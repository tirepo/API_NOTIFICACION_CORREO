const http = require('../lib/http');
const { solBaseUrl, httpRetries } = require('../config');

async function postWithRetry(path, data) {
  let lastError;
  for (let i = 0; i <= httpRetries; i++) {
    try {
      const res = await http.post(`${solBaseUrl}${path}`, data, {
        headers: { 'Content-Type': 'application/json' }
      });
      return res;
    } catch (e) {
      lastError = e;
      if (i === httpRetries) throw e;
    }
  }
  throw lastError;
}

async function obtenerDatosTramite(token, codigoTramite, datosSolicitados) {
  const body = { token, codigoTramite, datosSolicitados };
  const res = await postWithRetry('/ObtenerDatosTramite', body);
  return res.data;
}

async function enviarEmail(token, codigoTramite, datosEmail) {
  const body = { token, codigoTramite, datosEmail };
  const res = await postWithRetry('/EnviarEmail', body);
  return res.data;
}

module.exports = { obtenerDatosTramite, enviarEmail };
