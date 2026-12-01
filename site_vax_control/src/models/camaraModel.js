var database = require("../database/config");

function buscarCamaraPorEmpresa(empresaId) {

  var instrucaoSql = `SELECT * FROM camara c WHERE id_empresa = ${empresaId}`;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}



function listarCamara(empresaId) {

  var instrucaoSql = `SELECT 
  c.id,
c.nome AS nomeCamara,
COUNT(*) AS qtdSensores
FROM camara c
JOIN sensor s ON c.id = s.id_camara
WHERE id_empresa = '${empresaId}' 
GROUP BY c.nome, c.id
ORDER BY c.nome;`;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}



function listarSensores(empresaId) {
  var instrucaoSql = `SELECT
s.id,
s.nome AS sensor,
situacao,
c.nome AS camara
FROM
sensor s
JOIN camara c ON s.id_camara = c.id
WHERE id_empresa = '${empresaId}' `;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}


function listarAlertas(empresaId) {
  var instrucaoSql = `SELECT 
IFNULL(temperatura, 'Inativo') AS temperatura, 
c.nome AS camara, 
s.nome AS sensor, 
DATE_FORMAT(l.momento, '%d/%m/%Y') AS dataMomento, 
DATE_FORMAT(l.momento, '%H:%i:%s') AS horario,
CASE WHEN temperatura < 2 THEN 'Temperatura abaixo da margem segura'
WHEN temperatura > 8 THEN 'Temperatura acima da margem segura'
ELSE 'Sensor mudou para status "Inativo"' END AS descricao
FROM leitura l 
LEFT JOIN sensor s ON l.id_sensor = s.id 
LEFT JOIN camara c ON s.id_camara = c.id
WHERE (temperatura IS NULL OR temperatura NOT BETWEEN 2 AND 8) AND id_empresa = '${empresaId}' ORDER BY l.momento DESC;`;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}




function buscarSensor(empresaId, nomeSensor) {
  var instrucaoSql = `
    SELECT
      s.nome AS nomeSensor,
      c.nome AS nomeCamara,
      IFNULL(l.temperatura, 'Não consta') AS temperatura,
      situacao,
      DATE_FORMAT(l.momento, '%d/%m/%Y - %H:%i') AS momento
    FROM leitura l
    LEFT JOIN sensor s ON s.id = l.id_sensor
    LEFT JOIN camara c ON s.id_camara = c.id
    WHERE s.nome = '${nomeSensor}' AND id_empresa = '${empresaId}'
    ORDER BY l.momento DESC;
  `;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}


function buscarCamara(empresaId, nomeCamara) {
  var instrucaoSql = `
    SELECT 
c.nome AS NomeCamara,
COUNT(s.id) AS qtdSensores,
COUNT(CASE WHEN s.situacao = 'Ativo' THEN 1 END) AS qtdAtivos,
COUNT(CASE WHEN s.situacao = 'Inativo' THEN 1 END) AS qtdInativos
FROM camara c
LEFT JOIN sensor s ON c.id = s.id_camara
WHERE c.id_empresa = '${empresaId}' AND c.nome = '${nomeCamara}'
GROUP BY c.id, c.nome
ORDER BY c.nome;
  `;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function buscarSensoresPorCamara(empresaId, nomeCamara) {
  var instrucaoSql = `
    SELECT
s.nome AS nomeSensor,
IFNULL(temperatura, 'Não consta') AS temperatura,
situacao,
DATE_FORMAT(momento, '%d/%m/%Y - %H:%i') momento
FROM leitura l
LEFT JOIN sensor s ON s.id = l.id_sensor
LEFT JOIN camara c ON s.id_camara = c.id
WHERE c.nome = '${nomeCamara}' AND id_empresa = '${empresaId}'
ORDER BY l.momento DESC;
;
  `;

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
  listarCamara,
  listarSensores,
  listarAlertas,
  buscarSensor,
  buscarCamara,
  buscarSensoresPorCamara,
  cadastrar
}
