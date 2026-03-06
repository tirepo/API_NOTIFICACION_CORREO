const axios = require('axios');
const { httpTimeoutMs } = require('../config');

const instance = axios.create({
  timeout: httpTimeoutMs
});

module.exports = instance;
