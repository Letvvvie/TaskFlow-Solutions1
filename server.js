require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/database");

const PORT = process.env.PORT || 3000;

// Conectar a MongoDB
connectDB();

// Iniciar servidor
app.listen(PORT, () => {
    console.log("===================================");
    console.log("🚀 TaskFlow Solutions API");
    console.log(`🌐 Servidor ejecutándose en http://localhost:${PORT}`);
    console.log("===================================");
});