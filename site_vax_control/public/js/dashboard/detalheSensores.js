const grafico = document.getElementById("div_grafico");

const dados = [];
const dataHora = [];

var sensorVar = sessionStorage.NOME_SENSOR;
var camaraVar = sessionStorage.NOME_CAMARA;
var empresaId = sessionStorage.ID_EMPRESA;

function verDetalhesCamara(camaraId) {
  window.location.href = "detalhesCamara.html";
}

const kpis = document.getElementById("kpis-sensor");
const historico = document.querySelector("tbody");
const titulo = (document.getElementById("titulo-sensor").innerHTML =
  `${sensorVar}`);

// LOCAL ONDE É REQUISITADO A LISTA DE CAMARAS E SENSORES
fetch(`/camara/buscarSensor/${empresaId}/${sensorVar}`, {
  method: "GET",
  headers: {
    "Content-Type": "application/json",
  },
})
  .then(function (resposta) {
    console.log("ESTOU NO THEN DO buscarSensor()!");

    if (resposta.status == 200) {
      resposta.json().then((json) => {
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

        historico.innerHTML = "";
        for (let i = 0; i < json.length; i++) {
          historico.innerHTML += `
            <tr>
              <td>${json[i].temperatura}°C</td>
              <td>${json[i].momento}</td>
              </tr>`;
        }

        for(let i = json.length-1; i >= 0; i--) {

          dados.push(json[i].temperatura);
          dataHora.push(json[i].momento);
        }

        // GRAFICO DE TEMPERATURA
        const ctx = document.getElementById("grafico-detalhes");

        // ctx.update();

        new Chart(ctx, {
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
            /*Honestamente, essas options só servem para o gráfico funcionar com o CSS e preencher o card. Puramente responsividade*/
            maintainAspectRatio: false,
          },
        });
      });
    } else if (resposta.status == 204) {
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

      historico.innerHTML += `
            <tr>
              <td>Não consta</td>
              <td>Não consta</td>
            </tr>`;

      grafico.innerHTML = `<span style="display: block; margin-top: 80px;" class="texto-kpi-detalhes">Não há dados!</span>
`;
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
