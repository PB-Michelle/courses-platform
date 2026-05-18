const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema({
    nombre: {type: String, required: [true, 'El nombre es obligatorio']},
    email: {
        type: String,
        required: [true, 'El correo electrónico es obligatorio'],
        match: [/.+\@.+\..+/, 'El formato del correo electrónico no es válido']},
    contraseña: {
        type: String,
        required: [true, 'La contraseña es obligatoria'],
        minlength: [8, 'La contraseña debe tener mínimo 8 caracteres'],
        maxlength: [20, 'La contraseña no puede superar los 20 caracteres']},
    rol: {type: String, required: [true, 'Seleccionar un rol es obligatorio']},
    area_interes: String,
    fecha: { type: Date, default: Date.now }
});

module.exports = mongoose.model('usuarios', usuarioSchema, 'usuarios');
