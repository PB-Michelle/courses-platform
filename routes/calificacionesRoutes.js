const express = require('express');
const router = express.Router();
const calificacionController = require('../controllers/calificacionesController');

router.get('/calificaciones', calificacionController.getCalificaciones);
router.post('/calificaciones', calificacionController.createCalificacion);
router.put('/calificaciones/:id', calificacionController.updateCalificacion);
router.delete('/calificaciones/:id', calificacionController.deleteCalificacion);

module.exports = router;
