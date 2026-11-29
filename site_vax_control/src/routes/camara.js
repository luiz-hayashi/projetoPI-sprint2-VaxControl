var express = require("express");
var router = express.Router();

var camaraController = require("../controllers/camaraController");

router.get("/:empresaId", function (req, res) {
  camaraController.buscarCamaraPorEmpresa(req, res);
});


router.get('/listarCamaras/:empresaId', function (req, res) {
  camaraController.buscarCamaraSensor(req, res);
});

router.get('/listarSensores/:empresaId', function (req, res) {
  camaraController.listarSensores(req, res);
});


// função não utilizada
router.post("/cadastrar", function (req, res) {
  camaraController.cadastrar(req, res);
});




module.exports = router;