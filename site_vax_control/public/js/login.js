// IDEIA: tentativas ser um cooldown de 1 minuto caso seja bloqueado
let tentativasLogar = 0;
// if (tentativasLogar != 2) {}else {
//     mensagemCard("Login bloqueado! Por favor, tente fazer login novamente mais tarde.")
//     // window.location.href = '../index.html';
// }
// tentativasLogar++;

function entrar() {

    var emailVar = document.getElementById('ipt_email').value;
    var senhaVar = document.getElementById('ipt_senha').value;


    if (emailVar == "") {
        mensagemCard('O campo de email está vazio!');
    }
    else if (senhaVar == "") {
        mensagemCard('O campo de senha está vazio!');
    }
    else if (!emailVar.includes('@') || !emailVar.includes('.com')) {
        mensagemCard('O email não consta "@" ou ".com"');
    }
    else if ((emailVar.indexOf('.com')) < (emailVar.indexOf('@'))) {
        mensagemCard('O caractere "@" está alocado antes do ".com"');
    }
    else {

        aguardar();

        console.log("FORM LOGIN: ", emailVar);
        console.log("FORM SENHA: ", senhaVar);

        fetch("/usuarios/autenticar", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                emailServer: emailVar,
                senhaServer: senhaVar
            })
        }).then(function (resposta) {
            console.log("ESTOU NO THEN DO entrar()!")

            if (resposta.ok) {
                console.log(resposta);

                resposta.json().then(json => {
                    console.log(json);
                    console.log(JSON.stringify(json));
                    sessionStorage.EMAIL_USUARIO = json.email;
                    sessionStorage.NOME_USUARIO = json.nome;
                    sessionStorage.ID_USUARIO = json.id;
                    sessionStorage.ID_EMPRESA = json.empresaId;
                    sessionStorage.CAMARAS = JSON.stringify(json.camaras)

                    finalizarAguardar('Login efetuado com sucesso!');
                    setTimeout(function () {
                        window.location.href = './dashboard/dashboard.html';
                    }, 2000);

                });

            } else {

                console.log("Houve um erro ao tentar realizar o login!");

                resposta.text().then(texto => {
                    console.error(texto);
                    finalizarAguardar(texto);
                });
            }

        }).catch(function (erro) {
            console.log(erro);

            finalizarAguardar("Não foi possível conectar ao servidor.");
        })

        return false;
    }
}
