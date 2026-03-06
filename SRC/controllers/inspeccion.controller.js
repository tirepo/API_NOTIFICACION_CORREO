const Joi = require('joi');
const service = require('../services/notifications.service');

const schema = Joi.object({
  token: Joi.string().required(),
  codigoTramite: Joi.number().required(),
  destinoPath: Joi.string().optional(),
  plantillaId: Joi.alternatives().try(Joi.string(), Joi.number()).optional(),
  plantillaCodigo: Joi.string().optional(),
  asunto: Joi.string().optional(),
  cuerpo: Joi.string().optional(),
  registrarMensaje: Joi.boolean().default(true),
  placeholders: Joi.object({
    valoresReemplazablesAsunto: Joi.object().pattern(/.*/, Joi.string()).optional(),
    valoresReemplazablesCuerpo: Joi.object().pattern(/.*/, Joi.string()).optional()
  }).optional()
}).custom((value, helpers) => {
  const hasTemplate = value.plantillaId != null || !!value.plantillaCodigo;
  const hasFree = !!value.asunto && !!value.cuerpo;
  if (!hasTemplate && !hasFree) {
    return helpers.error('any.custom', { message: 'Debe especificar plantillaId/plantillaCodigo o asunto y cuerpo' });
  }
  if (hasTemplate && (value.asunto || value.cuerpo)) {
    return helpers.error('any.custom', { message: 'No mezcle plantilla con asunto/cuerpo' });
  }
  if ((value.asunto && !value.cuerpo) || (value.cuerpo && !value.asunto)) {
    return helpers.error('any.custom', { message: 'Si usa asunto/cuerpo, ambos son obligatorios' });
  }
  return value;
});

async function enviar(req, res, next) {
  try {
    const value = await schema.validateAsync(req.body, { abortEarly: false, stripUnknown: true });
    const result = await service.enviarNotificacionInspeccion(value);
    res.status(200).json({ resultado: true, mensaje: 'Envío solicitado', detalles: result });
  } catch (e) {
    next(e);
  }
}

module.exports = { enviar };