
  // vetor que add as metricas do eixo X
  // grafico 1
  const labels = [
    'Câmara A',
    'Câmara B',
    'Câmara C',
    'Câmara D'
  ];

  // vetores, receber as metricas do eixo X e colocar titulo, além estilizar a cor do grafico e quais dados serão mostrados
  // grafico 1
  const data = {
    labels: labels,
    datasets: [{
      label: 'Alertas',
      backgroundColor: 'rgb(255, 99, 132)',
      borderColor: 'rgb(255, 99, 132)',
      data: [4, 2, 2, 2],
    }]

  };

  // mudança do tipo e recebimento dos dados
  // grafico 1
  const config_line = {
    type: 'bar',
    data: data,

  };

  // mostrar grafico de temperatura em linha
  // grafico 1
  const grafico_temperatura = new Chart(
    document.getElementById('grafico-variacao'),
    config_line
  );

  var empresaId = sessionStorage.ID_EMPRESA;

  fetch(`/camara/listarAlertas/${empresaId}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    }
  }
  ).then(function (resposta) {
    console.log("ESTOU NO THEN DO entra listarAlertas()!")

    if (resposta.ok) {
      console.log(resposta);
      resposta.json().then(json => {

        document.getElementById('qtdAlertas').textContent = json.length;

      });

    } else {
      console.log("Houve um erro ao tentar encontrar as camaras e sensores");

      resposta.text().then(texto => {
        console.error(texto);
        // finalizarAguardar(texto);
      });
    }

  }).catch(function (erro) {
    console.log(erro);
  })
