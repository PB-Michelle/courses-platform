const express = require('express');
const router = express.Router();
const contenidoController = require('../controllers/contenidoController');

router.get('/contenidos', contenidoController.getContenidos);
router.post('/contenidos', contenidoController.createContenido);
router.put('/contenidos/:id', contenidoController.updateContenido);
router.delete('/contenidos/:id', contenidoController.deleteContenido);

module.exports = router;