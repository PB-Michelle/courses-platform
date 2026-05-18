const mongoose = require('mongoose');

const inscripcionSchema = new mongoose.Schema({
    usuario_id: {type: mongoose.Schema.Types.ObjectId, ref: 'usuarios', required: true},
    curso_id: {type: mongoose.Schema.Types.ObjectId, ref: 'cursos', required: true},
    fecha_inscripcion: { type: Date, required: [true, 'La fecha de inscripción es obligatoria'], default: Date.now },
    estado_curso: {type: Boolean},
    progreso_curso: {type: Number}
});

module.exports = mongoose.model('inscripcion', inscripcionSchema);