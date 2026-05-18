const Curso = require('../models/cursos');

exports.getCursos = async (req, res) => {
    const cursos = await Curso.find();
    res.json(cursos);
};

exports.createCurso = async (req, res) => {
    const nuevoCurso = new Curso(req.body);
    await nuevoCurso.save();
    res.json(nuevoCurso);
};

exports.updateCurso = async (req, res) => {
    const curso = await Curso.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(curso);
};

exports.deleteCurso = async (req, res) => {
    await Curso.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Curso eliminado' });
};
