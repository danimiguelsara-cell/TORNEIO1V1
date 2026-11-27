const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("."));

let inscritos = [];

if (fs.existsSync("inscritos.json")) {
    inscritos = JSON.parse(fs.readFileSync("inscritos.json"));
}


// VER INSCRITOS
app.get("/inscritos", (req,res)=>{
    res.json(inscritos);
});


// ADICIONAR INSCRIÇÃO
app.post("/inscricao",(req,res)=>{

    const {apelido, discord,jogo}=req.body;

    inscritos.push({
    id: Date.now(),
    apelido,
    discord,
    jogo
});

    salvar();

    res.json({
        sucesso:true
    });

});


// EXCLUIR JOGADOR
app.delete("/inscritos/:id",(req,res)=>{

    const id = Number(req.params.id);

    inscritos = inscritos.filter(
        jogador => jogador.id !== id
    );

    salvar();

    res.json({
        sucesso:true
    });

});


function salvar(){

    fs.writeFileSync(
        "inscritos.json",
        JSON.stringify(inscritos,null,2)
    );

}


app.listen(3000,()=>{

console.log("Servidor do torneio rodando na porta 3000");

});
