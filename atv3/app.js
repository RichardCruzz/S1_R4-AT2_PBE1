const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/eventos", (req, res) => {
    try {
        const { data } = req.query; //Captura a data

        //Ler o arquivo JSON
        const fileData = fs.readFileSync("./eventos.json", "utf-8");

        //Conversao de JSON para objeto JS
        let eventos = JSON.parse(fileData);

        //Aplica o filtro
        if (data) {
            eventos = eventos.filter(evento => evento.data === data);
        }

        res.status(200).json(eventos);

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON", error);
        res.status(500).send("Erro interno no servidor");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
