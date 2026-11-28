const crearVenta = async (req, res) => {
    try {
        const { productoId, cantidad } = req.body;

        if (!cantidad || cantidad <= 0) {
            return res.status(400).json({ error: '❌ La cantidad debe ser mayor a 0' });
        }

        const productoEncontrado = await Producto.findById(productoId);
        if (!productoEncontrado) {
            return res.status(404).json({ error: '❌ Producto no encontrado' });
        }

        const productoActualizado = await Producto.findOneAndUpdate(
            { _id: productoId, cantidad: { $gte: cantidad } },
            { $inc: { cantidad: -cantidad } },
            { returnDocument: 'after' }
        );

        if (!productoActualizado) {
            return res.status(400).json({
                error: `❌ Stock insuficiente. Solo quedan ${productoEncontrado.cantidad} unidades disponibles.`
            });
        }

        try {
            const datosVenta = {
                ...req.body,
                productoId,
                total: req.body.total ?? productoEncontrado.precio * cantidad
            };

            const nuevaVenta = new Venta(datosVenta);
            await nuevaVenta.save();

            return res.status(201).json({
                mensaje: '✅ Venta creada con éxito y stock actualizado',
                venta: nuevaVenta,
                stockRestante: productoActualizado.cantidad
            });
        } catch (errorGuardar) {
            await Producto.findByIdAndUpdate(productoId, { $inc: { cantidad: cantidad } });
            throw errorGuardar;
        }

    } catch (error) {
        if (error.name === 'ValidationError' || error.name === 'CastError') {
            return res.status(400).json({ error: `❌ Datos inválidos: ${error.message}` });
        }
        console.error('Error al crear la venta:', error);
        res.status(500).json({ error: 'Error al crear la venta' });
    }
};

const eliminarVenta = async (req, res) => {
    try {
        const { id } = req.params;
        const ventaEliminada = await Venta.findByIdAndDelete(id);

        if (!ventaEliminada) {
            return res.status(404).json({ error: '❌ Venta no encontrada' });
        }

        // 👇 AQUÍ VA ESE BLOQUE: devuelve el stock al producto cuando se borra/anula la venta
        if (ventaEliminada.productoId && ventaEliminada.cantidad) {
            await Producto.findByIdAndUpdate(ventaEliminada.productoId, {
                $inc: { cantidad: ventaEliminada.cantidad }
            });
        }

        res.json({ mensaje: '🗑️ Venta eliminada con éxito y stock restaurado' });
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({ error: '❌ ID de venta inválido' });
        }
        console.error('Error al eliminar la venta:', error);
        res.status(500).json({ error: 'Error al eliminar la venta' });
    }
};