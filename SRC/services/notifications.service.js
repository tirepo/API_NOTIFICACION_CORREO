const mapping = require('../config/mapping');
const solClient = require('./sol.client');

async function enviarNotificacionInspeccion(payload) {
  const destinoPath = payload.destinoPath || mapping.inspeccion.destinoPath;
  const datosEmail = {
    destino: destinoPath,
    registrarMensaje: payload.registrarMensaje !== false,
    valoresReemplazablesAsunto: payload.placeholders && payload.placeholders.valoresReemplazablesAsunto,
    valoresReemplazablesCuerpo: payload.placeholders && payload.placeholders.valoresReemplazablesCuerpo
  };

  if (payload.plantillaId != null) {
    datosEmail.plantillaId = payload.plantillaId;
  } else if (payload.plantillaCodigo) {
    datosEmail.plantillaCodigo = payload.plantillaCodigo;
  } else {
    datosEmail.asunto = payload.asunto;
    datosEmail.cuerpo = payload.cuerpo;
  }

  const data = await solClient.enviarEmail(payload.token, payload.codigoTramite, datosEmail);
  return data;
}

module.exports = { enviarNotificacionInspeccion };