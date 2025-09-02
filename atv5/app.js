const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/produtos/:pagina", (req, res) => {
    try {
        const { pagina } = req.params;
        const pageNum = parseInt(pagina);

        //Ler o arquivo JSON
        const data = fs.readFileSync("./produtos.json", "utf-8");
        const produtos = JSON.parse(data);

        const itensPorPagina = 10;
        const totalPaginas = Math.ceil(produtos.length / itensPorPagina);

        //Verifica se a página existe
        if (pageNum < 1 || pageNum > totalPaginas) {
            return res.status(404).json({ mensagem: "Página não encontrada" });
        }

    
        const inicio = (pageNum - 1) * itensPorPagina;
        const fim = inicio + itensPorPagina;

        //Slice retorna apenas os produto escolhidos
        const produtosPaginados = produtos.slice(inicio, fim);

        res.status(200).json(produtosPaginados);

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON", error);
        res.status(500).send("Erro interno no servidor");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
