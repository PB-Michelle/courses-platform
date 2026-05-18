const mongoose = require('mongoose');

const soporteSchema = new mongoose.Schema({
    usuario_id: {type: mongoose.Schema.Types.ObjectId, ref: 'usuarios', required: true},
    tipo_reporte: String,
    descripcion_reporte: {type: String, required: [true, 'La descripción del reporte es obligatoria']},
    estado_reporte: {type: String, required: true},
    fecha: { type: Date, required:[true, 'La fecha es obligatoria'], default: Date.now }
});

module.exports = mongoose.model('soporte', soporteSchema);