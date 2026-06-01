// Importa a biblioteca Express
const express = require('express');

// Cria a aplicação Express
const app = express()

// Define a porta onde o servidor irá rodar
const PORT = 3000;

// Cria uma rota GET para "/produtos"
app.get("/produtos", (req, res) => {
    // Cria uma lista de produtos
    const produtos = [
        {id: 1, nome: "Notebook", preco: 7000},
        {id: 2, nome: "Mouse", preco: 80}
    ];
    // Retorna a lista em formato JSON
    res.json(produtos);
});

// Inicia o servdor na porta definida
app.listen(PORT, () => {
    // Exibe mensagem no terminal
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});