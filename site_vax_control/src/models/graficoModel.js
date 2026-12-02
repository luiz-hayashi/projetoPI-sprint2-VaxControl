var database = require("../database/config");

// GRAFICO DE ALERTAS DA PAGINA DASHBOARD
function graficoAlerta(empresaId) {
  var instrucaoSql = `
SELECT 
c.nome AS camara,
COUNT(DISTINCT a.id) AS qtdAlertas
FROM camara c
LEFT JOIN sensor s ON c.id = s.id_camara
LEFT JOIN alerta a ON s.id = a.id_sensor
WHERE c.id_empresa = ${empresaId}
GROUP BY c.id, c.nome
ORDER BY c.nome ASC;
`;
  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

module.exports = { graficoAlerta };
