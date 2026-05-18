const Actividad = require('../models/actividades');

exports.getActividades = async (req, res) => {
    const actividades = await Actividad.find();
    res.json(actividades);
};

exports.createActividad = async (req, res) => {
    const nuevaActividad = new Actividad(req.body);
    await nuevaActividad.save();
    res.json(nuevaActividad);
};

exports.updateActividad = async (req, res) => {
    const actividad = await Actividad.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(actividad);
};

exports.deleteActividad = async (req, res) => {
    await Actividad.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Actividad eliminada' });
};
