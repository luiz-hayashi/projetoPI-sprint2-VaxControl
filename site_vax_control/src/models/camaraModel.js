var database = require("../database/config");

function buscarCamaraPorEmpresa(empresaId) {

  var instrucaoSql = `SELECT * FROM camara a WHERE id_empresa = ${empresaId}`;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}


// funcao não utilizada
function cadastrar(empresaId, descricao) {
  
  var instrucaoSql = `INSERT INTO (descricao, id_empresa) aquario VALUES (${descricao}, ${empresaId})`;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}


module.exports = {
  buscarCamaraPorEmpresa,
  cadastrar
}
