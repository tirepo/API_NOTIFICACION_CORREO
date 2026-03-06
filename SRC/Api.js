const express = require('express');
const pino = require('pino');
const config = require('./config');
const inspeccionRoutes = require('./routes/inspeccion.routes');
const errorHandler = require('./middlewares/error-handler');

const app = express();
const logger = pino({ level: config.logLevel });

app.use(express.json());
app.use((req, res, next) => {
  logger.info({ method: req.method, url: req.url });
  next();
});

app.use(inspeccionRoutes);
app.use(errorHandler);

app.listen(config.port, () => {
  logger.info({ msg: 'Servidor iniciado', port: config.port });
  logger.info(`http://localhost:${config.port}/`);
});
