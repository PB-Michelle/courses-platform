require('dotenv').config(); // carga las variables del archivo .env

const express = require('express');
const mongoose = require('mongoose');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Conexión a Mongo Atlas
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Conectado a MongoDB Atlas'))
    .catch(err => console.error('Error de conexión:', err));

// Puerto
app.listen(port, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});

const usuarioRoutes = require('./routes/usuariosRoutes');
const cursoRoutes = require('./routes/cursosRoutes');
const contenidoRoutes = require('./routes/contenidoRoutes');
const inscripcionRoutes = require('./routes/inscripcionRoutes');
const calificacionRoutes = require('./routes/calificacionesRoutes');
const notificacionRoutes = require('./routes/notificacionesRoutes');
const actividadRoutes = require('./routes/actividadesRoutes');
const soporteRoutes = require('./routes/soporteRoutes');

app.use('/api', usuarioRoutes);
app.use('/api', cursoRoutes);
app.use('/api', contenidoRoutes);
app.use('/api', inscripcionRoutes);
app.use('/api', calificacionRoutes);
app.use('/api', notificacionRoutes);
app.use('/api', actividadRoutes);
app.use('/api', soporteRoutes);
