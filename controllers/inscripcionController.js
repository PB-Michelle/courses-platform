const Inscripcion = require('../models/inscripcion');

exports.getInscripciones = async (req, res) => {
    const inscripciones = await Inscripcion.find();
    res.json(inscripciones);
};

exports.createInscripcion = async (req, res) => {
    const nuevaInscripcion = new Inscripcion(req.body);
    await nuevaInscripcion.save();
    res.json(nuevaInscripcion);
};

exports.updateInscripcion = async (req, res) => {
    const inscripcion = await Inscripcion.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(inscripcion);
};

exports.deleteInscripcion = async (req, res) => {
    await Inscripcion.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Inscripción eliminada' });
};
