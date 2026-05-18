const express = require('express');
const router = express.Router();
const cursoController = require('../controllers/cursosController');

router.get('/cursos', cursoController.getCursos);
router.post('/cursos', cursoController.createCurso);
router.put('/cursos/:id', cursoController.updateCurso);
router.delete('/cursos/:id', cursoController.deleteCurso);

module.exports = router;