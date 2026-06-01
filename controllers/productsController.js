function listarProdutos(req,res) {
    // Cria uma lista de produtos
    const produtos = [
        {id: 1, nome: "Notebook", preco: 7000},
        {id: 2, nome: "Mouse", preco: 80}
    ];
    // Retorna a lista em formato JSON
    res.json(produtos);
}
// Exporta a função para que ela possa ser utilizada em outros arquivos
module.exports = {
    listarProdutos
};