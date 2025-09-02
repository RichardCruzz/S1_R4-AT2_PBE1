const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/usuarios", (req, res) => {
    try {
        const { nome } = req.query; 

        //Ler o arquivo JSON
        const data = fs.readFileSync(`./usuarios.json`, `utf-8`);

        //Conversao de JSON para objeto JS
        let usuarios = JSON.parse(data);

        //Filtrar o nome
        if (nome) {
            usuarios = usuarios.filter(usuario =>
                usuario.nome.toLowerCase().includes(nome.toLowerCase())
            );
        }

        //Retorna a lista filtrada
        res.status(200).json(usuarios);

    } catch (error) {
        console.error(`Erro ao ler o arquivo JSON`, error);
        res.status(500).send(`Erro interno no servidor`);
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
