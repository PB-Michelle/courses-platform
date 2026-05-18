const Notificacion = require('../models/notificaciones');

exports.getNotificaciones = async (req, res) => {
    const notificaciones = await Notificacion.find();
    res.json(notificaciones);
};

exports.createNotificacion = async (req, res) => {
    const nuevaNotificacion = new Notificacion(req.body);
    await nuevaNotificacion.save();
    res.json(nuevaNotificacion);
};

exports.updateNotificacion = async (req, res) => {
    const notificacion = await Notificacion.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(notificacion);
};

exports.deleteNotificacion = async (req, res) => {
    await Notificacion.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Notificación eliminada' });
};
