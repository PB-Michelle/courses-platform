const express = require('express');
const router = express.Router();
const notificacionController = require('../controllers/notificacionesController');

router.get('/notificaciones', notificacionController.getNotificaciones);
router.post('/notificaciones', notificacionController.createNotificacion);
router.put('/notificaciones/:id', notificacionController.updateNotificacion);
router.delete('/notificaciones/:id', notificacionController.deleteNotificacion);

module.exports = router;
