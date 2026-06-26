const Task = require("../models/Task");

// Obtener todas las tareas
const getTasks = async (req, res) => {

    res.json({
        mensaje: "Aquí se mostrarán todas las tareas"
    });

};

// Obtener una tarea por ID
const getTaskById = async (req, res) => {

    res.json({
        mensaje: "Aquí se mostrará una tarea"
    });

};

// Crear una tarea
const createTask = async (req, res) => {

    res.json({
        mensaje: "Tarea creada correctamente"
    });

};

// Actualizar una tarea
const updateTask = async (req, res) => {

    res.json({
        mensaje: "Tarea actualizada"
    });

};

// Eliminar una tarea
const deleteTask = async (req, res) => {

    res.json({
        mensaje: "Tarea eliminada"
    });

};

module.exports = {

    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask

};