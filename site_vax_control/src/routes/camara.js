var express = require("express");
var router = express.Router();

var camaraController = require("../controllers/camaraController");


router.get("/listarCamaras/:empresaId", function (req, res) {
  camaraController.listarCamara(req, res);
});

router.get("/listarSensores/:empresaId", function (req, res) {
  camaraController.listarSensores(req, res);
});

router.get("/listarAlertas/:empresaId/:filtro?", function (req, res) {
  camaraController.listarAlertas(req, res);
});

router.get("/buscarSensor/:empresaId/:nomeSensor", function (req, res) {
  camaraController.buscarSensor(req, res);
});

router.get("/historicoSensor/:empresaId/:sensor/:filtro", function (req, res) {
  camaraController.historicoSensor(req, res);
});


router.get("/buscarCamara/:empresaId/:nomeCamara", function (req, res) {
  camaraController.buscarCamara(req, res);
});

router.get(
  "/buscarSensoresPorCamara/:empresaId/:nomeCamara",
  function (req, res) {
    camaraController.buscarSensoresPorCamara(req, res);
  },
);

router.get("/camaraMaisAlertas/:empresaId/:filtro", function (req, res) {
  camaraController.camaraMaisAlertas(req, res);
});

router.get("/contabilizar/:empresaId", function (req, res) {
  camaraController.contarCamarasEsensores(req, res);
});




router.get("/:empresaId", function (req, res) {
  camaraController.buscarCamaraPorEmpresa(req, res);
});


// função não utilizada
router.post("/cadastrar", function (req, res) {
  camaraController.cadastrar(req, res);
});

module.exports = router;
