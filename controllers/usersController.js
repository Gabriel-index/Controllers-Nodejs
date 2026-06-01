function listarUsuarios(req, res) {
    const usuarios = [
        {id: 1, nome: "Ana"},
        {id: 2, nome: "Carlos"}
    ];
    res.json(usuarios)
};
module.exports = {
    listarUsuarios
};