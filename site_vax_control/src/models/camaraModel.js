var database = require("../database/config");

function buscarCamaraPorEmpresa(empresaId) {

  var instrucaoSql = `SELECT * FROM camara c WHERE id_empresa = ${empresaId}`;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}



function buscarCamaraSensor(empresaId) {

  var instrucaoSql = `SELECT 
c.nome,
COUNT(*) AS qtdSensores
FROM camara c
JOIN sensor s ON c.id = s.id_camara
WHERE id_empresa = '${empresaId}' 
GROUP BY c.nome 
ORDER BY c.nome;`;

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
  buscarCamaraSensor,
  cadastrar
}
