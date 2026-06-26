const express = require("express");
const swaggerUI = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

const taskRoutes = require("./routes/taskRoutes");

const app = express();

// Middleware para leer JSON
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
    res.send("🚀 Bienvenido a la API de TaskFlow Solutions");
});

// Rutas de tareas
app.use("/tasks", taskRoutes);

// Documentación Swagger
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec));

module.exports = app;