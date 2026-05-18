const mongoose = require('mongoose');

const contenidoSchema = new mongoose.Schema({
    curso_id: String,
    tipo_contenido_url_archivo: String,
    duracion: String,
    metadatos: Object
});

module.exports = mongoose.model('contenidoMultimedia', contenidoSchema);