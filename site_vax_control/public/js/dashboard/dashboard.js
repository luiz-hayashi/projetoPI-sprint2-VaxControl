
// vetor que add as metricas do eixo X
// grafico 1
const camaras = [];
const alertas = [];

// vetores, receber as metricas do eixo X e colocar titulo, além estilizar a cor do grafico e quais dados serão mostrados
// grafico 1
const data = {
  labels: camaras,
  datasets: [{
    label: 'Alertas',
    backgroundColor: 'rgb(255, 0, 0)',
    borderColor: 'rgb(255, 0, 0)',
    data: alertas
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


// Função que mostra os alertas
function alertasRecentes() {
  var box = document.getElementById('boxAlertas');
  if (!box) return;

  var empresaId = sessionStorage.ID_EMPRESA;

  function mostrarCards(alertas) {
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

//CARD DE ALERTAS
  fetch(`/camara/listarAlertas/${empresaId}`, { cache: 'no-store' })
    .then(function (resposta) {
      if (resposta.status === 204) return [];
      if (!resposta.ok) throw new Error(`Erro ${resposta.status} ao listar alertas`);
      return resposta.json();
    })
    .then(function (alertas) {
      var qtd = document.getElementById('qtdAlertas');
      if (qtd) qtd.textContent = alertas.length;

      mostrarCards(alertas);
    })
    .catch(function (erro) {
      console.error(erro);
    });
} // <- fim de alertasRecentes()

function verDetalhesCamara(nomeCamara) {
  sessionStorage.NOME_CAMARA = nomeCamara;
  window.location.href = 'detalhesCamara.html';
}


function verDetalhesSensor(nomeSensor, nomeCamara) {
  sessionStorage.NOME_SENSOR = nomeSensor;
  sessionStorage.NOME_CAMARA = nomeCamara;
  window.location.href = 'detalheSensores.html';
}
















// KPI 3

function camaraMaisAlertas() {
  
  fetch(`/camara/camaraMaisAlertas/${empresaId}`)
  .then(function (resposta) {
    if (resposta.status === 204) return []; 
    return resposta.json(); 
  })
  .then(function (json) {
    if (!json || json.length === 0) return; // nada pra mostrar
    
    // atualiza os elementos HTML da 3ª KPI
    document.getElementById('camaraAlerta').textContent = json[0].camara || '-';
    document.getElementById('qtdAlertasCam').textContent = 'quantidade de alertas: ' + (json[0].qtdAlertas || 0);
    document.getElementById('qtdInativos').textContent = 'sensores inativos: ' + (json[0].sensoresInativos || 0);
  })
  .catch(function (erro) {
    console.error("Erro ao buscar camaraMaisAlertas:", erro);
  });
}


// KPI 2
function contarCamaras() {
  fetch(`/camara/contabilizar/${empresaId}`)
  .then(function (resposta) {
    if (resposta.status === 204) return [];
    return resposta.json();
  })
    .then(function (json) {
      if (!json || json.length == 0) return;

      var qtdCamaras = document.getElementById('qtdCamaras');
      var qtdSensores = document.getElementById('qtdSensores');
      var qtdAtivo = document.getElementById('qtdAtivo');
      var qtdInativo = document.getElementById('qtdInativo');


      qtdCamaras.textContent = json[0].qtdCamaras;
      qtdSensores.textContent = json[0].qtdSensores;
      qtdAtivo.textContent = json[0].qtdAtivos;
      qtdInativo.textContent = json[0].qtdInativos;
    })
    .catch(function (erro) {
      console.error("Erro ao buscar contabilizar:", erro);
    });
  }
  
  
function graficoAlerta() {
  fetch(`/grafico/alerta/${empresaId}`, { cache: 'no-store' })
    .then(function (resposta) {
      if (resposta.status === 204) return [];
      if (!resposta.ok) throw new Error(`Erro ${resposta.status} ao buscar o gráfico`);
      return resposta.json();
    })
    .then(function (json) {
      json.sort(function (a, b) {
        return String(a.camara).localeCompare(String(b.camara), 'pt-BR', { numeric: true });
      });

      var novasCamaras = json.map(function (item) { return item.camara; });
      var novosAlertas = json.map(function (item) { return Number(item.qtdAlertas); });

      var nadaMudou =
        JSON.stringify(novasCamaras) === JSON.stringify(camaras) &&
        JSON.stringify(novosAlertas) === JSON.stringify(alertas);

      if (nadaMudou) return; // não redesenha o gráfico

      // altera o conteúdo dos mesmos vetores que o gráfico já usa
      camaras.length = 0;
      alertas.length = 0;
      camaras.push(...novasCamaras);
      alertas.push(...novosAlertas);

      grafico_temperatura.update();
    })
    .catch(function (erro) {
      console.error("Erro ao buscar dados do gráfico:", erro);
    });
}



function atualizarDashboard() {
  alertasRecentes();     // KPI 1 e cards
  contarCamaras();       // KPI 2
  camaraMaisAlertas();   // KPI 3
  graficoAlerta();       // gráfico
}

atualizarDashboard();                  // carrega assim que a página abre
setInterval(atualizarDashboard, 5000); //
