var express = require("express");
var router = express.Router();

var empresaController = require("../controllers/empresaController");

router.get("/alerta", function (req, res) {
    empresaController.graficoAlerta(req, res);
});

module.exports = router;