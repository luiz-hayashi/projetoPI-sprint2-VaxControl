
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



// Função que mostra os alertas
function alertasRecentes() {
  var box = document.getElementById('boxAlertas');
  if (!box) return;

  var empresaId = sessionStorage.ID_EMPRESA;

  function mostrarCards(alertas) {
    // mantém o título que já existe no HTML
    var titulo = box.querySelector('.titulo-alerta');

    var elementoHtml = '<p class="titulo-alerta">Alertas recentes</p>';
    var recentes = alertas.slice(0, 3);

    if (recentes.length === 0) {
      elementoHtml += '<p class="texto-card detalhes" style="margin-left: 10px">Nenhum alerta recente.</p>';
    }

    for (var i = 0; i < recentes.length; i++) {
      var alerta = recentes[i];
      var camara = alerta.camara || '';
      var sensor = alerta.nomeSensor || '';
      var descricao = alerta.descricao || '';

      if ((alerta.descricao).includes('Inativo')) {
        elementoHtml += `
          <div class="card-alerta sensor">
            <p class="titulo-card-sensor">
              <a class="animacao" onclick='verDetalhesCamara(${JSON.stringify(camara)})'>${camara}</a>
              -
              <a class="animacao" onclick='verDetalhesSensor(${JSON.stringify(sensor)}, ${JSON.stringify(camara)})'>${sensor}</a>
            </p>
            <p class="texto-card">${descricao}</p>
            <p class="texto-card detalhes">Sensor localizado na ${camara}</p>
            <span class="alinhar-data">
              <p class="texto-card detalhes">${alerta.momento} - ${alerta.horario}</p>
            </span>
          </div>`;
      } else {
        elementoHtml += `
          <div class="card-alerta camara">
            <p class="titulo-card-sensor">
              <a class="animacao kpi-info" onclick='verDetalhesCamara(${JSON.stringify(camara)})'>${camara}</a>
            </p>
            <p class="texto-card">Temperatura: ${alerta.temperatura}°C</p>
            <p class="texto-card detalhes">${alerta.descricao}</p>
            <span class="alinhar-data">
              <p class="texto-card detalhes">${alerta.momento} - ${alerta.horario}</p>
            </span>
          </div>`;
      }
    }

    box.innerHTML = elementoHtml;
  }

  fetch(`/camara/listarAlertas/${empresaId}`)
    .then(function (resposta) {
      if (resposta.status === 204) return [];
      return resposta.json();
    })
    .then(function (alertas) {
      mostrarCards(alertas);
    })
    .catch(function (erro) {
      console.log(erro);
      mostrarCards([]);
    });
}

function verDetalhesCamara(nomeCamara) {
  sessionStorage.NOME_CAMARA = nomeCamara;
  window.location.href = 'detalhesCamara.html';
}

function verDetalhesSensor(nomeSensor, nomeCamara) {
  sessionStorage.NOME_SENSOR = nomeSensor;
  sessionStorage.NOME_CAMARA = nomeCamara;
  window.location.href = 'detalheSensores.html';
}
