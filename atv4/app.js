const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/livros", (req, res) => {
    try {
        const { titulo, autor, ano } = req.query;

        //Ler o arquivo JSON
        const fileData = fs.readFileSync("./livros.json", "utf-8");

        //Conversao de JSON para objeto JS
        let livros = JSON.parse(fileData);

        //Filtra o título 
        if (titulo) {
            livros = livros.filter(livro =>
                livro.titulo.toLowerCase().includes(titulo.toLowerCase())
            );
        }

        //Filtra o autor
        if (autor) {
            livros = livros.filter(livro =>
                livro.autor.toLowerCase().includes(autor.toLowerCase())
            );
        }

        //Filtra o ano
        if (ano) {
            const anoNum = parseInt(ano);
            livros = livros.filter(livro => livro.ano >= anoNum);
        }

        res.status(200).json(livros);

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON", error);
        res.status(500).send("Erro interno no servidor");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
