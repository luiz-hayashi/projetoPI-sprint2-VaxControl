function graficoAlerta(req, res) {
  var empresaId = req.params.empresaId;

  camaraModel
    .graficoAlerta(empresaId)
    .then((buscarAlerta) => {
      if (buscarAlerta.length > 0) {
        res.status(200).json(buscarAlerta);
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

module.exports = { graficoAlerta };