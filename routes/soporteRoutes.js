const express = require('express');
const router = express.Router();
const soporteController = require('../controllers/soporteController');

router.get('/soportes', soporteController.getSoportes);
router.post('/soportes', soporteController.createSoporte);
router.put('/soportes/:id', soporteController.updateSoporte);
router.delete('/soportes/:id', soporteController.deleteSoporte);

module.exports = router;
