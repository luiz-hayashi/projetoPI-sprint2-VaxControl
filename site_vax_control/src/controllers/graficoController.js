var graficoModel = require("../models/graficoModel");

function graficoAlerta(req, res) {
  var empresaId = req.params.empresaId;

  graficoModel.graficoAlerta(empresaId)
    .then(function (resultado) {
      if (resultado.length > 0) {
        res.status(200).json(resultado);
      } else {
        res.status(204).json([]);
      }
    })
    .catch(function (erro) {
      console.log(erro);
      console.log("Houve um erro ao buscar os dados do gráfico: ", erro.sqlMessage);
      res.status(500).json(erro.sqlMessage);
    });
}

function graficoSensores(req, res) {
  var nomeCamara = req.params.nomeCamara;
  var empresaId = req.params.empresaId;

  // Corrigido: chamando o graficoModel e a função graficoSensores
  graficoModel.graficoSensores(empresaId, nomeCamara)
    .then(function (resultado) {
      if (resultado.length > 0) {
        res.status(200).json(resultado);
      } else {
        res.status(204).json([]);
      }
    })
    .catch(function (erro) {
      console.log(erro);
      console.log("Houve um erro ao buscar o histórico dos sensores: ", erro.sqlMessage);
      res.status(500).json(erro.sqlMessage);
    });
}

// Corrigido: exportando as duas funções!
module.exports = { 
  graficoAlerta,
  graficoSensores
};
