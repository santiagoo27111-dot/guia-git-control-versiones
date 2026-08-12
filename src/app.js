const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Servidor funcionando correctamente");
});

app.get("/saludo", (req, res) => {
    res.send("¡Hola desde el backend!");
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});