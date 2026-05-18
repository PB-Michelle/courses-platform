const mongoose = require('mongoose');

const cursoSchema = new mongoose.Schema({
    curso_id: {type: mongoose.Schema.Types.ObjectId, ref: 'cursos', required: true},
    categoria_curso: {type: String, required:[true, 'Seleccionar una categoría de curso es obligatorio']},
    descripcion_curso: {
        type: String,
        required:[true, 'La descripción del curso es obligatoria'],
        minlength:[50, 'La descripción no puede ser menor de 50 caracteres'],
        maxlength:[300, 'La descripción no puede superar los 300 caracteres']
    },
    nivel_curso: String,
    id_creador: String,
    fecha_publicacion: { type: Date, default: Date.now },
    lecciones: {
        type: [String],
        validate: {validator: function(arr) {
            return arr.length >= 3;
            },
            message: 'El curso debe tener al menos 3 lecciones'
        }
    },
    total_lecciones: {type: Number},
    titulo_leccion: {type: String, required:[true, 'El título de la lección es obligatorio']}
});

module.exports = mongoose.model('cursos', cursoSchema);