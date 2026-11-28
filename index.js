const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// Habilitar CORS para que la web se pueda conectar y aceptar JSON
app.use(cors());
app.use(express.json());

// Conexión a MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ Conectado exitosamente a MongoDB Atlas (Allen_Shop)'))
    .catch((error) => console.error('❌ Error al conectar a MongoDB:', error));

// Rutas principales de la API
app.use('/api/productos', require('./routes/productoRoutes'));
app.use('/api/clientes', require('./routes/clienteRoutes'));
app.use('/api/ventas', require('./routes/ventaRoutes'));

// Configuración y encendido del servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🌐 Servidor corriendo en http://127.0.0.1:${PORT}`);
});