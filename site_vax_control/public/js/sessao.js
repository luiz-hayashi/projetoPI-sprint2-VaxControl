// nome do usuario
const nomeUsuario = document.getElementById('perfil_b');
if (nomeUsuario) {
    nomeUsuario.textContent = sessionStorage.NOME_USUARIO;
}

// mensagem de bem vindo
const elementoUsuario = document.querySelector('.user');
if (elementoUsuario) {
    elementoUsuario.textContent = 'Bem vindo(a) ' + sessionStorage.NOME_USUARIO;
}

// pega o id da empresa da sessão do usuario
var empresaId = sessionStorage.ID_EMPRESA;

// sessão
function validarSessao() {
    var email = sessionStorage.EMAIL_USUARIO;
    var nome = sessionStorage.NOME_USUARIO;

    var b_usuario = document.getElementById("b_usuario");

    if (email != null && nome != null) {
        b_usuario.innerHTML = nome;
    } else {
        window.location = "../login.html";
    }
}

function limparSessao() {
    sessionStorage.clear();
    window.location = "../login.html";
}

// carregamento (loading)
function aguardar() {
    var divAguardar = document.getElementById("div_aguardar");
    var botao = document.querySelector(".botaoLogin, .botaoCadastro");

    if (divAguardar) {
        divAguardar.style.display = "flex";
    }
    if (botao) {
        botao.disabled = true;
    }
}

function finalizarAguardar(texto) {

    setTimeout(function () {
        var divAguardar = document.getElementById("div_aguardar");
        var botao = document.querySelector(".botaoLogin, .botaoCadastro");

        if (divAguardar) {
            divAguardar.style.display = "none";
        }
        if (botao) {
            botao.disabled = false;
        }
        if (texto) {
            mensagemCard(texto);
        }
    }, 1000);
}

// limpa os campos de todos os inputs com a classe "inputs"
function limparFormulario() {
    var campos = document.querySelectorAll(".inputs");

    for (var i = 0; i < campos.length; i++) {
        campos[i].value = "";
    }
}

// mensagem de erro no card (usada no login e no cadastro)
function mensagemCard(msg) {
    var cardErro = document.getElementById('cardErro');
    var mensagemDeCard = document.getElementById('mensagem_erro');

    // só executa em páginas que possuem o card de erro
    if (!cardErro || !mensagemDeCard) {
        return;
    }

    cardErro.style.display = "block";
    mensagemDeCard.innerHTML = msg;
    setTimeout(sumirMensagem, 5000);
}

function sumirMensagem() {
    var cardErro = document.getElementById('cardErro');

    if (cardErro) {
        cardErro.style.display = "none";
    }
}

