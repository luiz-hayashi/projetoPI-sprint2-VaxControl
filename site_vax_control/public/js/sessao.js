// nome do usuario
const nomeUsuario = document.getElementById('perfil_b');
nomeUsuario.textContent = sessionStorage.NOME_USUARIO;

document.querySelector('.user').textContent = 'Bem vindo(a) ' + sessionStorage.NOME_USUARIO;