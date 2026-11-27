const formulario = document.getElementById("formulario");

// Verifica se este navegador já fez uma inscrição
if (localStorage.getItem("jaInscrito") === "true") {

    document.getElementById("mensagem").innerHTML =
    "❌ Este navegador já realizou uma inscrição.";

    const botao = formulario.querySelector('button[type="submit"]') || formulario.querySelector("button");

    if (botao) {
        botao.disabled = true;
    }

}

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
                apelido: apelido,
                discord: discord,
                jogo: jogo
            })
        });

        const dados = await resposta.json();

        // Marca este navegador como já inscrito
        localStorage.setItem("jaInscrito", "true");

        document.getElementById("mensagem").innerHTML =
        "✅ Inscrição enviada com sucesso!";

        // Desativa o botão após a inscrição
        const botao = formulario.querySelector('button[type="submit"]') || formulario.querySelector("button");

        if (botao) {
            botao.disabled = true;
        }

        formulario.reset();

    } catch (erro) {

        document.getElementById("mensagem").innerHTML =
        "❌ Erro ao enviar inscrição.";

        console.log(erro);

    }

});