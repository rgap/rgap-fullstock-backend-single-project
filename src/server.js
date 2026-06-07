import "dotenv/config";
import express from "express";
import morgan from "morgan";

const app = express();
const PORT = process.env.PORT || 3000;

// Registrar llamadas HTTP en consola
app.use(morgan("dev"));

// Habilitar lectura de JSON en el cuerpo de las peticiones (req.body)
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "Fullstock API - Node.js & Express" });
});

app.listen(PORT, () => {
    console.log(`Servidor HTTP corriendo en http://localhost:${PORT}`);
});