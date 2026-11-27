const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("."));

let inscritos = [];

// Carregar inscritos salvos
if (fs.existsSync("inscritos.json")) {

    inscritos = JSON.parse(
        fs.readFileSync("inscritos.json")
    );

}

// Salvar inscritos
function salvarInscritos() {

    fs.writeFileSync(
        "inscritos.json",
        JSON.stringify(inscritos, null, 2)
    );

}

// Mostrar inscritos
app.get("/inscritos", (req, res) => {

    res.json(inscritos);

});

// Fazer inscrição
app.post("/inscricao", (req, res) => {

    const {
        apelido,
        discord,
        jogo
    } = req.body;

    const novoInscrito = {

        id: Date.now(),

        apelido,

        discord,

        jogo

    };

    inscritos.push(novoInscrito);

    salvarInscritos();

    res.json({
        sucesso: true,
        id: novoInscrito.id
    });

});

// Excluir inscrito
app.delete("/inscritos/:id", (req, res) => {

    const id = Number(req.params.id);

    inscritos = inscritos.filter(
        jogador => jogador.id !== id
    );

    salvarInscritos();

    res.json({
        sucesso: true
    });

});

// Salvar chave
app.post("/salvar-chave", (req, res) => {

    fs.writeFileSync(
        "chave.json",
        JSON.stringify(req.body, null, 2)
    );

    res.json({
        sucesso: true
    });

});

// Carregar chave
app.get("/chave", (req, res) => {

    if (fs.existsSync("chave.json")) {

        let chave = JSON.parse(
            fs.readFileSync("chave.json")
        );

        res.json(chave);

    } else {

        res.json([]);

    }

});

// IMPORTANTE PARA O RENDER
app.listen(process.env.PORT || 3000, () => {

    console.log("Servidor rodando!");

});