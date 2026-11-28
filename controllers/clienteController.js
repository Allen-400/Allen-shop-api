const Cliente = require('../models/Cliente');

const obtenerClientes = async (req, res) => {
    try {
        const clientes = await Cliente.find();
        res.json(clientes);
    } catch (error) {
        console.error('Error detallado en clientes:', error);
        res.status(500).json({ error: 'Error al obtener los clientes' });
    }
};

const crearCliente = async (req, res) => {
    try {
        const nuevoCliente = new Cliente(req.body);
        await nuevoCliente.save();
        res.status(201).json({ 
            mensaje: '✅ Cliente creado con éxito', 
            cliente: nuevoCliente 
        });
    } catch (error) {
        console.error('Error al crear el cliente:', error);
        res.status(500).json({ error: 'Error al crear el cliente' });
    }
};

const actualizarCliente = async (req, res) => {
    try {
        const { id } = req.params;
        const clienteActualizado = await Cliente.findByIdAndUpdate(id, req.body, { 
            returnDocument: 'after', 
            runValidators: true 
        });

        if (!clienteActualizado) {
            return res.status(404).json({ error: '❌ Cliente no encontrado' });
        }

        res.json({
            mensaje: '✅ Cliente actualizado con éxito',
            cliente: clienteActualizado
        });
    } catch (error) {
        console.error('Error al actualizar el cliente:', error);
        res.status(500).json({ error: 'Error al actualizar el cliente' });
    }
};

const eliminarCliente = async (req, res) => {
    try {
        const { id } = req.params;
        const clienteEliminado = await Cliente.findByIdAndDelete(id);

        if (!clienteEliminado) {
            return res.status(404).json({ error: '❌ Cliente no encontrado' });
        }

        res.json({ mensaje: '🗑️ Cliente eliminado con éxito' });
    } catch (error) {
        console.error('Error al eliminar el cliente:', error);
        res.status(500).json({ error: 'Error al eliminar el cliente' });
    }
};

module.exports = {
    obtenerClientes,
    crearCliente,
    actualizarCliente,
    eliminarCliente
};