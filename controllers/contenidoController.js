const ContenidoMultimedia = require('../models/contenido_multimedia');

exports.getContenidos = async (req, res) => {
    const contenidos = await ContenidoMultimedia.find();
    res.json(contenidos);
};

exports.createContenido = async (req, res) => {
    const nuevoContenido = new ContenidoMultimedia(req.body);
    await nuevoContenido.save();
    res.json(nuevoContenido);
};

exports.updateContenido = async (req, res) => {
    const contenido = await ContenidoMultimedia.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(contenido);
};

exports.deleteContenido = async (req, res) => {
    await ContenidoMultimedia.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Contenido eliminado' });
};
