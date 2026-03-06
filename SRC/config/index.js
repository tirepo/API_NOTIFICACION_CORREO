const dotenv = require('dotenv');
dotenv.config();

const config = {
  port: process.env.PORT || 3000,
  solBaseUrl: process.env.SOL_BASE_URL || 'http://localhost:5000',
  httpTimeoutMs: parseInt(process.env.HTTP_TIMEOUT_MS || '10000', 10),
  httpRetries: parseInt(process.env.HTTP_RETRIES || '2', 10),
  logLevel: process.env.LOG_LEVEL || 'info'
};

module.exports = config;
