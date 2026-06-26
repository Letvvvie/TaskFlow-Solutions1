 const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: true
    },

    descripcion: {
        type: String,
        required: true
    },

    prioridad: {
        type: String,
        enum: ["Alta", "Media", "Baja"],
        required: true
    },

    estado: {
        type: String,
        enum: ["Pendiente", "En proceso", "Finalizada"],
        default: "Pendiente"
    },

    usuarioAsignado: {
        type: String,
        required: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Task", taskSchema);