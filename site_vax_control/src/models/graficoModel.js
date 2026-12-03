var database = require("../database/config");

// GRAFICO DE ALERTAS DA PAGINA DASHBOARD
function graficoAlerta(empresaId, horas) {
  let filtro = '';
  if (horas == 1 || horas == 24) {
    filtro = `AND a.momento_alerta >= NOW() - INTERVAL ${horas} HOUR`;
  }
  var instrucaoSql = `
    SELECT 
      c.nome AS camara,
      COUNT(DISTINCT a.id) AS qtdAlertas
    FROM camara c
    LEFT JOIN sensor s ON c.id = s.id_camara
    LEFT JOIN alerta a ON s.id = a.id_sensor ${filtro}
    WHERE c.id_empresa = ${Number(empresaId)}
    GROUP BY c.id, c.nome
    ORDER BY c.nome ASC;
`;
  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}


// GRAFICO DE SENSORES DA PAGINA DETALHES CAMARAS
function graficoSensores(empresaId, nomeCamara) {
  var instrucaoSql = `
SELECT 
    s.nome AS nomeSensor,
    IFNULL(l.temperatura, 'Sem leitura') AS temperatura,
    DATE_FORMAT(l.momento, '%d/%m/%Y') AS momento,
    DATE_FORMAT(l.momento, '%H:%i') AS horario,
    s.situacao
FROM leitura AS l
INNER JOIN sensor AS s ON s.id = l.id_sensor
INNER JOIN camara AS c ON c.id = s.id_camara
WHERE c.nome = '${nomeCamara}' 
  AND c.id_empresa = ${empresaId}
  AND s.situacao = 'Ativo'
ORDER BY l.id ASC;
`;
  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

module.exports = {
  graficoAlerta,
  graficoSensores
};
