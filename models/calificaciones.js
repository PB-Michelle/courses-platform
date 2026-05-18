const mongoose = require('mongoose');

const calificacionSchema = new mongoose.Schema({
    usuario_id: {type: mongoose.Schema.Types.ObjectId, ref: 'usuarios', required: true},
    curso_id: {type: mongoose.Schema.Types.ObjectId, ref: 'cursos', required: true},
    calificacion_curso: {type: Number, min: 1, max: 5},
    comentario_curso: {
        type:String,
        maxlength:[200, 'El comentario no puede superar los 200 caracteres']},
    fecha_calificacion: { type: Date, default: Date.now }
});

module.exports = mongoose.model('calificacion', calificacionSchema);