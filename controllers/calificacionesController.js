const Calificacion = require('../models/calificaciones');

exports.getCalificaciones = async (req, res) => {
    const calificaciones = await Calificacion.find();
    res.json(calificaciones);
};

exports.createCalificacion = async (req, res) => {
    const nuevaCalificacion = new Calificacion(req.body);
    await nuevaCalificacion.save();
    res.json(nuevaCalificacion);
};

exports.updateCalificacion = async (req, res) => {
    const calificacion = await Calificacion.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(calificacion);
};

exports.deleteCalificacion = async (req, res) => {
    await Calificacion.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Calificación eliminada' });
};
