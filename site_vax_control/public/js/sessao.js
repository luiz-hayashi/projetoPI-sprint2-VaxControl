// nome do usuario
const nomeUsuario = document.getElementById('perfil_b');
nomeUsuario.textContent = sessionStorage.NOME_USUARIO;

// mensagem de bem vindo
document.querySelector('.user').textContent = 'Bem vindo(a) ' + sessionStorage.NOME_USUARIO;

// pega o id da empresa da sessão do usuario
var empresaId = sessionStorage.ID_EMPRESA;

