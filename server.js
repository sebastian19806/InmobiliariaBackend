// server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const { sequelize } = require("./models");
const authRoutes = require("./routes/auth");
const propertiesRoutes = require("./routes/properties");
const favoritesRoutes = require("./routes/favorites");
const adminRoutes = require("./routes/admin");

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(express.json());
app.use(cookieParser());

// CORS CORREGIDO PARA VITE (5173)
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Rutas
app.use("/auth", authRoutes);
app.use("/properties", propertiesRoutes);
app.use("/favorites", favoritesRoutes);
app.use("/admin", adminRoutes);

// Ruta de prueba
app.get("/", (req, res) => res.json({ message: "API Inmobiliaria OK" }));

// Iniciar servidor
async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: false });

    console.log("DB conectada y sincronizada");
    app.listen(PORT, () =>
      console.log(`Server listening on port ${PORT}`)
    );
  } catch (err) {
    console.error("No se pudo conectar a la BD:", err);
    process.exit(1);
  }
}

start();
