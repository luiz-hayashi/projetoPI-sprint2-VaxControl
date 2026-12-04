const grafico = document.getElementById("div_grafico");

const dados = [];
const dataHora = [];
let graficoDetalhes = null; // variavel para guardar o gráfico, e caso ela esteje null, o gráfico carrega pela primeira vez.
let ultimaResposta = "";

var sensorVar = sessionStorage.NOME_SENSOR;
var camaraVar = sessionStorage.NOME_CAMARA;
var empresaId = sessionStorage.ID_EMPRESA;

function verDetalhesCamara(camaraId) {
  window.location.href = "detalhesCamara.html";
}

const kpis = document.getElementById("kpis-sensor");
const historico = document.querySelector("tbody");
const titulo = (document.getElementById("titulo-sensor").innerHTML = `${sensorVar}`);

function atualizarHistorico() {
  let filtro = document.getElementById("filtroHoras").value;

  fetch(`/camara/historicoSensor/${empresaId}/${sensorVar}/${filtro}`, { cache: "no-store" })
    .then(function (resposta) {
      if (resposta.status == 204) return [];
      if (!resposta.ok) throw new Error(`Erro ${resposta.status} no histórico`);

      return resposta.json();
    })
    .then(function (json) {
      if (json.length == 0) {
        historico.innerHTML = `<tr><td colspan="2">Sem leituras no período</td></tr>`;
        return;
      }
      historico.innerHTML = json.map((item) => `
        <tr>
          <td>${item.temperatura}°C</td>
          <td>${item.momento}</td>
        </tr>`).join("");
    })
    .catch((erro) => console.error(erro));
}

function atualizarTabela() {
  fetch(`/camara/buscarSensoresPorCamara/${empresaId}/${camaraVar}`, { cache: 'no-store' })
    .then(function (resposta) {
      if (resposta.status === 204) return [];
      if (!resposta.ok) throw new Error(`Erro ${resposta.status} ao listar sensores`);
      return resposta.json();
    })
    .then(function (json) {
      if (json.length === 0) {
        historico.innerHTML = '<tr><td colspan="4">Nenhum sensor encontrado.</td></tr>';
        return;
      }

      historico.innerHTML = json.map(function (item) { 
        const leitura = item.ultimaLeitura === 'Sem leitura' ? 'Sem leitura' : `${item.ultimaLeitura} ºC`; 

        return `
                    <tr>
                        <td>${item.nomeSensor}</td>
                        <td>${leitura}</td>
                        <td>${item.situacao}</td>
                        <td>${item.momento}</td>
                    </tr>`;
      }).join(''); 
    })
    .catch(function (erro) {
      console.error(erro);
    });
}

// LOCAL ONDE É REQUISITADO A LISTA DE CAMARAS E SENSORES
function atualizarSensor() {

  fetch(`/camara/buscarSensor/${empresaId}/${sensorVar}`, {
    method: "GET",
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
    },
  })
    .then(function (resposta) {
      console.log("ESTOU NO THEN DO buscarSensor()!");

      if (resposta.status == 200) {
        resposta.json().then((json) => {
          const respostaAtual = JSON.stringify(json);
          if (respostaAtual === ultimaResposta) return;
          ultimaResposta = respostaAtual; // aqui só acontece caso a ultima resposta seja diferente da resposta atual, justamente pra atualizar qual é a ultima resposta

          kpis.innerHTML = ` 
            <div class="card-kpi-detalhes">
              <span class="titulo-kpi-detalhes">STATUS:</span>
              <span class="texto-kpi-detalhes">${json[0].situacao}</span>
            </div>
            <div class="card-kpi-detalhes">
              <span class="titulo-kpi-detalhes">CÂMARA:</span>
              <span class="texto-kpi-detalhes">${json[0].nomeCamara}</span>
            </div>
            <div class="card-kpi-detalhes">
              <span class="titulo-kpi-detalhes">ÚLTIMA LEITURA:</span>
              <span class="texto-kpi-detalhes">${json[0].temperatura}°C</span>
              <span class="texto-kpi-detalhes">${json[0].momento}</span>
            </div>`;


          dados.length = 0;
          dataHora.length = 0;

          for (let i = json.length - 1; i >= 0; i--) {
            dados.push(json[i].temperatura);
            dataHora.push(json[i].momento);
          }

          // GRAFICO DE TEMPERATURA
          if (graficoDetalhes === null) { // 
            const ctx = document.getElementById("grafico-detalhes");

            graficoDetalhes = new Chart(ctx, {
              type: "line",
              data: {
                labels: dataHora,
                datasets: [
                  {
                    label: "Medida capturada",
                    data: dados,
                    borderWidth: 1,
                  },
                ],
              },
              options: {
                maintainAspectRatio: false,
                scales: {
                  y: {
                    title: {
                      display: true,
                      text: "Temperatura (°C)" // título na lateral
                    }
                  }
                },
                /*Honestamente, essas options só servem para o gráfico funcionar com o CSS e preencher o card. Puramente responsividade*/
                maintainAspectRatio: false,
              },
            });
          } else { // else onde cai caso o gráfico já exista
            graficoDetalhes.update(); // só muda o gráfico para ter os novos dados
          }
        });
      } else if (resposta.status == 204) {
        ultimaResposta = "";
        console.log("Nenhum dado encontrado para este sensor.");

        kpis.innerHTML = ` 
            <div class="card-kpi-detalhes">
              <span class="titulo-kpi-detalhes">STATUS:</span>
              <span class="texto-kpi-detalhes">Não consta</span>
            </div>
            <div class="card-kpi-detalhes">
              <span class="titulo-kpi-detalhes">CÂMARA:</span>
              <span class="texto-kpi-detalhes">Não consta</span>
            </div>
            <div class="card-kpi-detalhes">
              <span class="titulo-kpi-detalhes">ÚLTIMA LEITURA:</span>
              <span class="texto-kpi-detalhes">Não consta</span>
            </div>
          `;

        historico.innerHTML = ` 
              <tr>
                <td>Não consta</td>
                <td>Não consta</td>
              </tr>`;

        if (graficoDetalhes === null) {
          grafico.innerHTML = `<span style="display: block; margin-top: 80px;" class="texto-kpi-detalhes">Não há dados!</span>`;
        }
      } else {
        console.log("Houve um erro ao tentar encontrar as camaras e sensores");
        resposta.text().then((texto) => {
          console.error(texto);
        });
      }
    })
    .catch(function (erro) {
      console.log(erro);
    });
}

atualizarHistorico();
atualizarSensor();
document.getElementById("filtroHoras").addEventListener('change', atualizarHistorico);
setInterval(atualizarHistorico, 5000);
setInterval(atualizarSensor, 5000);