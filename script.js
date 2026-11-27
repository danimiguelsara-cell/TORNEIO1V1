const formulario = document.getElementById("formulario");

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

        document.getElementById("mensagem").innerHTML =
        "✅ Inscrição enviada com sucesso!";

        formulario.reset();

    } catch (erro) {

        document.getElementById("mensagem").innerHTML =
        "❌ Erro ao enviar inscrição.";

        console.log(erro);

    }

});
