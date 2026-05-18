const mongoose = require('mongoose');

const notificacionSchema = new mongoose.Schema({
    usuario_id: {type: mongoose.Schema.Types.ObjectId, ref: 'usuarios', required: true},
    tipo_notificacion: String,
    mensaje_notificacion: {type: String},
    fecha_notificacion: { type: Date, default: Date.now }
});

module.exports = mongoose.model('notificaciones', notificacionSchema);
