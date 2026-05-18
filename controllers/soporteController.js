const Soporte = require('../models/soporte');

exports.getSoportes = async (req, res) => {
    const soportes = await Soporte.find();
    res.json(soportes);
};

exports.createSoporte = async (req, res) => {
    const nuevoSoporte = new Soporte(req.body);
    await nuevoSoporte.save();
    res.json(nuevoSoporte);
};

exports.updateSoporte = async (req, res) => {
    const soporte = await Soporte.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(soporte);
};

exports.deleteSoporte = async (req, res) => {
    await Soporte.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Soporte eliminado' });
};
