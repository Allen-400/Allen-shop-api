const express = require('express');
const router = express.Router();
const { 
    obtenerProductos, 
    crearProducto, 
    actualizarProducto, 
    eliminarProducto 
} = require('../controllers/productoController');

// Rutas base
router.get('/', obtenerProductos);
router.post('/', crearProducto);

// Rutas que requieren el ID del producto
router.put('/:id', actualizarProducto);
router.delete('/:id', eliminarProducto);

module.exports = router;