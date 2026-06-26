const Task = require("../models/Task");

const obtenerTodas = (filtro) => Task.find(filtro);

const obtenerPorId = (id) => Task.findById(id);

const crear = (datos) => new Task(datos).save();

const actualizar = (id, datos) =>
    Task.findByIdAndUpdate(id, datos, { new: true });

const eliminar = (id) =>
    Task.findByIdAndDelete(id);

module.exports = {
    obtenerTodas,
    obtenerPorId,
    crear,
    actualizar,
    eliminar
};