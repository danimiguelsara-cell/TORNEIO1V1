const formulario = document.getElementById("formulario");

async function verificarInscricao() {

    const id = localStorage.getItem("idInscricao");

    if (!id) return;

    try {

        const resposta = await fetch("/inscritos");
        const inscritos = await resposta.json();

        const existe = inscritos.find(j => j.id == id);

        if (existe) {

            document.getElementById("mensagem").innerHTML =
            "❌ Este navegador já realizou uma inscrição.";

            const botao = formulario.querySelector("button");

            if (botao) botao.disabled = true;

        } else {

            localStorage.removeItem("idInscricao");

        }

    } catch (erro) {

        console.log(erro);

    }

}

verificarInscricao();

formulario.addEventListener("submit", async function(e) {

    e.preventDefault();

    const apelido = document.getElementById("apelido").value;
    const discord = document.getElementById("discord").value;
    const jogo = document.getElementById("jogo").value;

    try {

        const resposta = await fetch("/inscricao", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                apelido,
                discord,
                jogo

            })

        });

        const dados = await resposta.json();

        localStorage.setItem("idInscricao", dados.id);

        document.getElementById("mensagem").innerHTML =
        "✅ Inscrição enviada com sucesso!";

        formulario.reset();

        const botao = formulario.querySelector("button");

        if (botao) botao.disabled = true;

    } catch (erro) {

        document.getElementById("mensagem").innerHTML =
        "❌ Erro ao enviar inscrição.";

        console.log(erro);

    }

});