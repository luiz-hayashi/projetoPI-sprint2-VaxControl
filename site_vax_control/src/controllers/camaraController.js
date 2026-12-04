var camaraModel = require("../models/camaraModel");

function buscarCamaraPorEmpresa(req, res) {
  var empresaId = req.params.empresaId;

  camaraModel
    .buscarCamaraPorEmpresa(empresaId)
    .then((resultado) => {
      if (resultado.length > 0) {
        res.status(200).json(resultado);
      } else {
        res.status(204).json([]);
      }
    })
    .catch((erro) => {
      console.log(erro);
      console.log("Houve um erro ao buscar as camaras: ", erro.sqlMessage);
      res.status(500).json(erro.sqlMessage);
    });
}

function listarCamara(req, res) {
  var empresaId = req.params.empresaId;

  camaraModel
    .listarCamara(empresaId)
    .then((resCamaraSensor) => {
      if (resCamaraSensor.length > 0) {
        res.status(200).json(resCamaraSensor);
      } else {
        res.status(204).json([]);
      }
    })
    .catch((erro) => {
      console.log(erro);
      console.log(
        "Houve um erro ao buscar as camaras e seus respectivos sensores: ",
        erro.sqlMessage,
      );
      res.status(500).json(erro.sqlMessage);
    });
}

function listarSensores(req, res) {
  var empresaId = req.params.empresaId;

  camaraModel
    .listarSensores(empresaId)
    .then((resSensores) => {
      if (resSensores.length > 0) {
        res.status(200).json(resSensores);
      } else {
        res.status(204).json([]);
      }
    })
    .catch((erro) => {
      console.log(erro);
      console.log(
        "Houve um erro ao buscar todos os sensores: ",
        erro.sqlMessage,
      );
      res.status(500).json(erro.sqlMessage);
    });
}

function listarAlertas(req, res) {
  var empresaId = req.params.empresaId;
  let filtro = req.params.filtro;
  let horas;

  if (filtro === "ultimaHora") {
    horas = 1;
  }
  if (filtro === "ultimas24Horas") {
    horas = 24;
  }
  if(filtro=== "ultimas12Horas"){
    horas = 12;
  }

  camaraModel
    .listarAlertas(empresaId, horas)
    .then((resAlertas) => {
      if (resAlertas.length > 0) {
        res.status(200).json(resAlertas);
      } else {
        res.status(204).json([]);
      }
    })
    .catch((erro) => {
      console.log(erro);
      console.log(
        "Houve um erro ao buscar todos os sensores: ",
        erro.sqlMessage,
      );
      res.status(500).json(erro.sqlMessage);
    });
}

function buscarSensor(req, res) {
  var nomeSensor = req.params.nomeSensor;
  var empresaId = req.params.empresaId;

  camaraModel
    .buscarSensor(empresaId, nomeSensor)
    .then((resBuscarSensor) => {
      if (resBuscarSensor.length > 0) {
        res.status(200).json(resBuscarSensor);
      } else {
        res.status(204).json([]);
      }
    })
    .catch((erro) => {
      console.log(erro);
      console.log(
        "Houve um erro ao buscar todos os sensores: ",
        erro.sqlMessage,
      );
      res.status(500).json(erro.sqlMessage);
    });
}

function historicoSensor(req, res) {
  let empresaId = req.params.empresaId;
  let sensor = req.params.sensor;
  let filtro  = Number(req.params.filtro);

  camaraModel.historicoSensor(empresaId, sensor, filtro)
    .then((resultado) => {
      if (resultado.length > 0) res.status(200).json(resultado);
      else res.status(204).send();
    })
    .catch((erro) => {
      console.log(erro);
      res.status(500).json(erro.sqlMessage);
    });
}

function buscarCamara(req, res) {
  var nomeCamara = req.params.nomeCamara;
  var empresaId = req.params.empresaId;

  camaraModel
    .buscarCamara(empresaId, nomeCamara)
    .then((buscarCamara) => {
      if (buscarCamara.length > 0) {
        res.status(200).json(buscarCamara);
      } else {
        res.status(204).json([]);
      }
    })
    .catch((erro) => {
      console.log(erro);
      console.log("Houve um erro ao buscar alguma camara: ", erro.sqlMessage);
      res.status(500).json(erro.sqlMessage);
    });
}

function buscarSensoresPorCamara(req, res) {
  var nomeCamara = req.params.nomeCamara;
  var empresaId = req.params.empresaId;

  camaraModel
    .buscarSensoresPorCamara(empresaId, nomeCamara)
    .then((buscarCamara) => {
      if (buscarCamara.length > 0) {
        res.status(200).json(buscarCamara);
      } else {
        res.status(204).json([]);
      }
    })
    .catch((erro) => {
      console.log(erro);
      console.log("Houve um erro ao buscar alguma camara: ", erro.sqlMessage);
      res.status(500).json(erro.sqlMessage);
    });
}

function camaraMaisAlertas(req, res) {
  var empresaId = req.params.empresaId;
  var filtro = req.params.filtro;
  let horas;
  if (filtro == "ultimaHora"){
    horas = 1;
  }
  if (filtro == "ultimas24Horas"){
    horas = 24;
  }
  camaraModel
    .camaraMaisAlertas(empresaId, horas)
    .then((buscarMaisAlerta) => {
      if (buscarMaisAlerta.length > 0) {
        res.status(200).json(buscarMaisAlerta);
      } else {
        res.status(204).json([]);
      }
    })
    .catch((erro) => {
      console.log(erro);
      console.log(
        "Houve um erro ao buscar a câmara com mais alertas: ",
        erro.sqlMessage,
      );
      res.status(500).json(erro.sqlMessage);
    });
}

function contarCamarasEsensores(req, res) {
  var empresaId = req.params.empresaId;

  camaraModel
    .contarCamarasEsensores(empresaId)
    .then((resultado) => {
      if (resultado.length > 0) {
        res.status(200).json(resultado);
      } else {
        res.status(204).json([]);
      }
    })
    .catch((erro) => {
      console.log(erro);
      console.log("Houve um erro ao buscar as camaras: ", erro.sqlMessage);
      res.status(500).json(erro.sqlMessage);
    });
}

// funcao não utilizada
function cadastrar(req, res) {
  var descricao = req.body.descricao;
  var empresaId = req.body.empresaId;

  if (descricao == undefined) {
    res.status(400).send("descricao está undefined!");
  } else if (empresaId == undefined) {
    res.status(400).send("empresaId está undefined!");
  } else {
    camaraModel
      .cadastrar(descricao, empresaId)
      .then((resultado) => {
        res.status(201).json(resultado);
      })
      .catch((erro) => {
        console.log(erro);
        console.log(
          "\nHouve um erro ao realizar o cadastro! Erro: ",
          erro.sqlMessage,
        );
        res.status(500).json(erro.sqlMessage);
      });
  }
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
