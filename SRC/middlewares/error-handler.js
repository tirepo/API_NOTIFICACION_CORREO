module.exports = function (err, req, res, next) {
  const status = err.status || (err.isJoi ? 400 : 500);
  const payload = { resultado: false, mensaje: err.message || 'Error' };
  if (err.isJoi && err.details) {
    payload.detalles = err.details.map(d => d.message);
  }
  res.status(status).json(payload);
};
