const mongoose = require('mongoose');

const ventaSchema = new mongoose.Schema({
    productoId: {
        type: String,
        required: true
    },
    cantidad: {
        type: Number,
        required: true,
        min: 1
    },
    total: {
        type: Number,
        required: true,
        min: 0
    }
}, { timestamps: true });

module.exports = mongoose.model('Venta', ventaSchema);