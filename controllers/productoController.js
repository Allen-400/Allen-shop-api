const Producto = require('../models/Producto');

// Obtener todos los productos (GET)
const obtenerProductos = async (req, res) => {
    try {
        const productos = await Producto.find();
        res.json(productos);
    } catch (error) {
        console.error('Error detallado en productos:', error);
        res.status(500).json({ error: 'Error al obtener los productos' });
    }
};

// Crear un nuevo producto (POST)
const crearProducto = async (req, res) => {
    try {
        const nuevoProducto = new Producto(req.body);
        await nuevoProducto.save();
        res.status(201).json({
            mensaje: '✅ Producto creado con éxito',
            producto: nuevoProducto
        });
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({ error: `❌ Datos inválidos: ${error.message}` });
        }
        console.error('Error al crear el producto:', error);
        res.status(500).json({ error: 'Error al crear el producto' });
    }
};

// Actualizar un producto (PUT)
const actualizarProducto = async (req, res) => {
    try {
        const { id } = req.params;
        const productoActualizado = await Producto.findByIdAndUpdate(id, req.body, {
            returnDocument: 'after',
            runValidators: true
        });

        if (!productoActualizado) {
            return res.status(404).json({ error: '❌ Producto no encontrado' });
        }

        res.json({
            mensaje: '✅ Producto actualizado con éxito',
            producto: productoActualizado
        });
    } catch (error) {
        if (error.name === 'ValidationError' || error.name === 'CastError') {
            return res.status(400).json({ error: `❌ Datos o ID inválidos: ${error.message}` });
        }
        console.error('Error al actualizar el producto:', error);
        res.status(500).json({ error: 'Error al actualizar el producto' });
    }
};

// Eliminar un producto (DELETE)
const eliminarProducto = async (req, res) => {
    try {
        const { id } = req.params;
        const productoEliminado = await Producto.findByIdAndDelete(id);

        if (!productoEliminado) {
            return res.status(404).json({ error: '❌ Producto no encontrado' });
        }

        res.json({
            mensaje: '🗑️ Producto eliminado con éxito'
        });
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({ error: '❌ ID de producto inválido' });
        }
        console.error('Error al eliminar el producto:', error);
        res.status(500).json({ error: 'Error al eliminar el producto' });
    }
};

module.exports = {
    obtenerProductos,
    crearProducto,
    actualizarProducto,
    eliminarProducto
};