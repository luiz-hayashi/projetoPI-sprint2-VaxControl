var express = require("express");
var router = express.Router();

var empresaController = require("../controllers/empresaController");
var graficoController = require("../controllers/graficoController");

router.get("/alerta/:empresaId/:filtro?", function (req, res) {
  graficoController.graficoAlerta(req, res);
});


router.get("/sensor/historico/:empresaId/:nomeCamara", function (req, res) {
  graficoController.graficoSensores(req, res);
});

router.get("/:empresaId", function (req, res) {
  camaraController.buscarCamaraPorEmpresa(req, res);
});

module.exports = router;