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
ORDER BY c.nome ASC;`;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function listarSensores(empresaId) {
  var instrucaoSql = `SELECT
s.id,
s.nome AS nomeSensor,
situacao,
c.nome AS camara
FROM
sensor s
JOIN camara c ON s.id_camara = c.id
WHERE id_empresa = ${empresaId}; `;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function listarAlertas(empresaId, horas) {
  let filtro = "";
  if (horas == 1 || horas == 24 || horas == 12){
    filtro = `AND a.momento_alerta >= NOW() - INTERVAL ${horas} HOUR`;
  }

  var instrucaoSql = `SELECT
s.id AS idSensor, 
a.id AS idAlerta,
a.descricao AS descricao,
s.nome AS nomeSensor,
s.situacao AS situacao,
c.nome AS camara,
IFNULL(l.temperatura, 'Sem leitura') AS temperatura,
IFNULL(DATE_FORMAT(a.momento_alerta, '%d/%m/%Y'), 'Sem data') AS momento,
IFNULL(DATE_FORMAT(a.momento_alerta, '%H:%i'), 'Sem horário') AS horario
FROM alerta AS a
INNER JOIN sensor AS s ON a.id_sensor = s.id
INNER JOIN camara AS c ON s.id_camara = c.id
LEFT JOIN leitura AS l ON a.id_leitura = l.id
WHERE c.id_empresa = ${empresaId} ${filtro}
ORDER BY a.momento_alerta DESC, a.id DESC;`;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function buscarSensor(empresaId, nomeSensor) {
  var instrucaoSql = `
    SELECT 
    s.nome AS nomeSensor,
    c.nome AS nomeCamara,
    s.situacao,
    IFNULL(l.temperatura, 'Não consta') AS temperatura,
    IFNULL(DATE_FORMAT(l.momento, '%d/%m/%Y - %H:%i'), 'Não consta') AS momento
FROM sensor s
INNER JOIN camara c ON s.id_camara = c.id
LEFT JOIN leitura l ON s.id = l.id_sensor
WHERE s.nome = '${nomeSensor}' AND c.id_empresa = ${empresaId}
ORDER BY l.momento DESC LIMIT 6;
;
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
GROUP BY c.id, c.nome;
  `;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function historicoSensor(empresaId, sensor, filtro) {
  const nome = String(sensor).replace(/\\/g, "\\\\").replace(/'/g, "''");
  const horas = Number(filtro) || 1; // garante um número (padrão: 1 hora)

  const instrucaoSql = `
    SELECT l.temperatura,
      DATE_FORMAT(l.momento, '%d/%m/%Y - %H:%i:%s') AS momento
    FROM leitura l
    JOIN sensor s ON s.id = l.id_sensor
    JOIN camara c ON c.id = s.id_camara
    WHERE c.id_empresa = ${Number(empresaId)}
      AND s.nome = '${nome}'
      AND l.momento >= NOW() - INTERVAL ${horas} HOUR
    ORDER BY l.momento DESC, l.id DESC;
  `;

  return database.executar(instrucaoSql);
}

function buscarSensoresPorCamara(empresaId, nomeCamara) {
  var instrucaoSql =`
    SELECT
      s.nome AS nomeSensor,
      CASE
        WHEN s.situacao = 'Ativo' THEN IFNULL(l.temperatura, 'Sem leitura')
        ELSE 'Sem leitura'
      END AS ultimaLeitura,
      CASE
        WHEN s.situacao = 'Ativo' THEN DATE_FORMAT(l.momento, '%d/%m/%Y - %H:%i')
        ELSE 'Sem leitura'
        END AS momento,
      s.situacao
    FROM sensor AS s
    JOIN camara AS c ON c.id = s.id_camara
    LEFT JOIN leitura AS l
      ON l.id = (
        SELECT l2.id
        FROM leitura AS l2
        WHERE l2.id_sensor = s.id
        ORDER BY l2.momento DESC, l2.id DESC
        LIMIT 1
      )
    WHERE c.id_empresa = ${Number(empresaId)}
      AND c.nome = '${nomeCamara}'
    ORDER BY s.id;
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

//KPI 3
function camaraMaisAlertas(empresaId, horas) {
  const instrucaoSql = `
    SELECT 
      c.id AS idCamara,
      c.nome AS camara,
      COUNT(DISTINCT a.id) AS qtdAlertas,
      COUNT(DISTINCT CASE WHEN s.situacao = 'Inativo' THEN s.id END) AS sensoresInativos
    FROM camara c
    LEFT JOIN sensor s ON c.id = s.id_camara
    LEFT JOIN alerta a ON s.id = a.id_sensor
      AND a.momento_alerta >= NOW() - INTERVAL ${horas} HOUR
    WHERE c.id_empresa = ${empresaId}
    GROUP BY c.id, c.nome
    ORDER BY qtdAlertas DESC, sensoresInativos DESC
    LIMIT 1;
  `;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}


// KPI 2
function contarCamarasEsensores(empresaId) {
  var instrucaoSql = `
SELECT 
COUNT(DISTINCT c.id) AS qtdCamaras,
COUNT(DISTINCT s.id) AS qtdSensores,
COUNT(DISTINCT CASE WHEN s.situacao = 'Ativo' THEN s.id END) AS qtdAtivos,
COUNT(DISTINCT CASE WHEN s.situacao = 'Inativo' THEN s.id END) AS qtdInativos
FROM camara c
LEFT JOIN sensor s ON c.id = s.id_camara
WHERE c.id_empresa = ${empresaId};
`;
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
  camaraMaisAlertas,
  contarCamarasEsensores,
  cadastrar,
  historicoSensor
};
