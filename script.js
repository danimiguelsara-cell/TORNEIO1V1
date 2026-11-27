const formulario = document.getElementById("formulario");


// Atualizar vagas disponíveis
async function atualizarVagas(){

    try {

        const resposta = await fetch("/vagas");

        const dados = await resposta.json();


        document.getElementById("vagas").innerHTML =
        `🔥 Vagas restantes: ${dados.restantes}/16`;


        // Se acabar as vagas, bloqueia o botão
        if(dados.restantes <= 0){

            const botao = formulario.querySelector("button");

            if(botao){

                botao.disabled = true;

            }

            document.getElementById("mensagem").innerHTML =
            "❌ Todas as vagas foram preenchidas!";

        }


    } catch(erro){

        console.log("Erro ao carregar vagas:", erro);

    }

}


atualizarVagas();




// Verificar se este navegador já tem inscrição
async function verificarInscricao(){


    const id = localStorage.getItem("idInscricao");


    if(!id){

        return;

    }



    try {


        const resposta = await fetch("/inscritos");

        const inscritos = await resposta.json();



        const existe = inscritos.find(

            jogador => jogador.id == id

        );



        if(existe){


            document.getElementById("mensagem").innerHTML =
            "❌ Inscrição ja efetuada.";



            const botao = formulario.querySelector("button");


            if(botao){

                botao.disabled = true;

            }



        }else{


            // Se foi apagado no admin, libera novamente

            localStorage.removeItem("idInscricao");


        }



    }catch(erro){


        console.log("Erro ao verificar inscrição:", erro);


    }


}


verificarInscricao();





// Enviar inscrição
formulario.addEventListener("submit", async function(e){


    e.preventDefault();



    const apelido = document.getElementById("apelido").value;

    const discord = document.getElementById("discord").value;

    const jogo = document.getElementById("jogo").value;




    try {



        const resposta = await fetch("/inscricao",{


            method:"POST",


            headers:{


                "Content-Type":"application/json"


            },


            body:JSON.stringify({


                apelido,

                discord,

                jogo


            })


        });




        const dados = await resposta.json();




        if(!resposta.ok){


            document.getElementById("mensagem").innerHTML =

            "❌ " + dados.mensagem;


            return;


        }




        // Salva o ID da inscrição

        localStorage.setItem(

            "idInscricao",

            dados.id

        );




        document.getElementById("mensagem").innerHTML =

        "✅ Inscrição enviada com sucesso!";




        formulario.reset();



        const botao = formulario.querySelector("button");


        if(botao){

            botao.disabled = true;

        }



        atualizarVagas();



    }catch(erro){



        document.getElementById("mensagem").innerHTML =

        "❌ Erro ao enviar inscrição.";



        console.log(erro);


    }



});