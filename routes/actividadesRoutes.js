const express = require('express');
const router = express.Router();
const actividadController = require('../controllers/actividadesController');

router.get('/actividades', actividadController.getActividades);
router.post('/actividades', actividadController.createActividad);
router.put('/actividades/:id', actividadController.updateActividad);
router.delete('/actividades/:id', actividadController.deleteActividad);

module.exports = router;
