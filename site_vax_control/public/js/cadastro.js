// Array para armazenar empresas cadastradas para validação de código de ativação 
let listaEmpresa = [];

function cadastrar() {
    // aguardar();

    //Recupere o valor da nova input pelo nome do id
    // Agora vá para o método fetch logo abaixo


    var nomeVar = document.getElementById('ipt_nome').value;
    var emailVar = document.getElementById('ipt_email').value;
    var senhaVar = document.getElementById('ipt_senha').value;
    var codigoVar = document.getElementById('ipt_codigo').value;
    var idEmpresaVincular

    // Verificando se há algum campo em branco
    if (
        nomeVar == "" ||
        emailVar == "" ||
        senhaVar == "" ||
        codigoVar == ""
    ) {
        mensagemCard('Verifique se existe algum campo vazio!');
        // finalizarAguardar();
        // return false;
    }
    else if (!emailVar.includes('@') || !emailVar.includes('.com')) {
        mensagemCard('O email não consta "@" ou ".com"');
    }
    else if ((emailVar.indexOf('.com')) < (emailVar.indexOf('@'))) {
        mensagemCard('O caractere "@" está alocado antes do ".com"');
    }
    else {
        let empresaEncontrada = null;

        for (let i = 0; i < listaEmpresa.length; i++) {
            if (listaEmpresa[i].codigo_ativacao == codigoVar) {
                empresaEncontrada = listaEmpresa[i];
                break;
            }
        }

        if (!empresaEncontrada) {
            mensagemCard('código de ativação inválido!');
            return;
        }

        idEmpresaVincular = empresaEncontrada.id;
        console.log("Código de ativação válido.");


        aguardar();

        // Enviando o valor da nova input
        fetch("/usuarios/cadastrar", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                // crie um atributo que recebe o valor recuperado aqui
                // Agora vá para o arquivo routes/usuario.js
                nomeServer: nomeVar,
                emailServer: emailVar,
                senhaServer: senhaVar,
                idEmpresaVincularServer: idEmpresaVincular
            }),
        })
            .then(function (resposta) {
                console.log("resposta: ", resposta);

                if (resposta.ok) {
                    finalizarAguardar("Cadastro realizado com sucesso! Redirecionando para tela de Login...");

                    limparFormulario();

                    setTimeout(() => {
                        window.location = "login.html";
                    }, 2000);

                } else {
                    console.log("Houve um erro ao tentar realizar o cadastro!");
                    
                    finalizarAguardar("Houve um erro ao tentar realizar o cadastro!");
                }
            })
            .catch(function (resposta) {
                console.log(`#ERRO: ${resposta}`);
                
                finalizarAguardar("Houve um erro ao tentar realizar o cadastro.");
            });

        return false;
    }
}

// Listando empresas cadastradas 
function listar() {
    fetch("/empresas/listar", {
        method: "GET",
    })
        .then(function (resposta) {
            resposta.json().then((empresas) => {
                empresas.forEach((empresa) => {
                    listaEmpresa.push(empresa);

                    console.log("listaEmpresa")
                    console.log(listaEmpresa[0].codigo_ativacao)
                });
            });
        })
        .catch(function (resposta) {
            console.log(`#ERRO: ${resposta}`);
        });
}
