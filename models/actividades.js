const mongoose = require('mongoose');

const actividadSchema = new mongoose.Schema({
    curso_id: {type: mongoose.Schema.Types.ObjectId, ref: 'cursos', required: true},
    tipo: String,
    preguntas: [{
        pregunta_id: String,
        texto: String,
        opciones: [String],
        respuesta_correcta: String,
        puntos: Number
    }],
    fecha_creacion: { type: Date, default: Date.now },
    estado: String
});

module.exports = mongoose.model('actividades', actividadSchema);
