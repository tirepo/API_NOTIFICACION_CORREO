const express = require('express');
const ctrl = require('../controllers/inspeccion.controller');

const router = express.Router();

router.post('/notificaciones/inspeccion/enviar', ctrl.enviar);

module.exports = router;
