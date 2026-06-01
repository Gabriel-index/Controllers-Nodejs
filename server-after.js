// Importa a biblioteca Express
const express = require('express');
// Cria a aplicação Express
const app = express();
// Define a porta onde o servidor irá rodar
const PORT = 3000;
// Importa a função listarProdutos de dentro dos controllers
const { listarProdutos } = require("./controllers/productsController");

// Cria um EndPoint (método GET + rota "/produtos")
// Quando este for acessado, a função listarProdutos será distarada
app.get("/produtos", listarProdutos);

// Inicia o servidor na porta definida
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});