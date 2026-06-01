const express = require("express");
const app = express();
const PORT = 3000;
// Importando os controllers
const {listarProdutos} = require("./controllers/productsController");
const {listarUsuarios} = require("./controllers/usersController");

app.get("/produtos", listarProdutos); //ENDPOINT
app.get("/usuarios", listarUsuarios); //ENDPOINT

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});