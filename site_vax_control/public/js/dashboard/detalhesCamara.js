// id do grafico 
const grafico = document.getElementById('div_grafico');

// pega o nome da camara e do sensor sessão
var sensorVar = sessionStorage.NOME_SENSOR;
var empresaId = sessionStorage.ID_EMPRESA;
var camaraVar = sessionStorage.NOME_CAMARA;

function verDetalhesCamara(camaraId) {
    window.location.href = 'detalhesCamara.html';
}

// pega o elemento tbody
const kpis = document.getElementById('indicadores-kpi');
const historico = document.querySelector('tbody');
document.getElementById('titulo-camara').innerHTML = `${camaraVar}`;

// LOCAL ONDE É REQUISITADO A LISTA DE CAMARAS E SENSORES
fetch(`/camara/buscarCamara/${empresaId}/${camaraVar}`, {
    method: "GET",
    headers: {
        "Content-Type": "application/json"
    }
}).then(function (resposta) {
    console.log("ESTOU NO THEN DO buscarSensor()!");

    if (resposta.status == 200) {
        resposta.json().then(json => {

            kpis.innerHTML = ` 
                <div class="card">
                    <p>Quantidade de sensores</p>
                    <h2>${json[0].qtdSensores}</h2>
                </div>
                <div class="card">
                    <p>Sensores Ativos</p>
                    <h2>${json[0].qtdAtivos}</h2>
                </div>
                <div class="card">
                    <p>Sensores Inativos</p>
                    <h2>${json[0].qtdInativos}</h2>
                </div>`;

        });

    } else if (resposta.status == 204) {
        console.log("Nenhum dado encontrado para este sensor.");

        kpis.innerHTML = ` 
             <div class="card">
                    <p>Quantidade de sensores</p>
                    <h2>—</h2>
                </div>
                <div class="card">
                    <p>Sensores Ativos</p>
                    <h2>—</h2>
                </div>
                <div class="card">
                    <p>Sensores Inativos</p>
                    <h2>—</h2>
                </div>
        `;

        grafico.innerHTML = `<span style="display: block; margin-top: 80px;" class="texto-kpi-detalhes">Não há dados!</span>`;
    } else {
        console.log("Houve um erro ao tentar encontrar as camaras e sensores");
        resposta.text().then(texto => {
            console.error(texto);
        });
    }
}).catch(function (erro) {
    console.log(erro);
});


// LOCAL ONDE É REQUISITADO A LISTA DE SENSORES
fetch(`/camara/buscarSensoresPorCamara/${empresaId}/${camaraVar}`, {
    method: "GET",
    headers: {
        "Content-Type": "application/json"
    }
}).then(function (resposta) {
    console.log("ESTOU NO THEN DO entra listarSensores()!");

    if (resposta.status == 200) {
        console.log(resposta);
        resposta.json().then(json => {

            historico.innerHTML = "";
            for (let i = 0; i < json.length; i++) {

                let leituraFormatada;
                if (json[i].ultimaLeitura == 'Sem leitura') {
                    leituraFormatada = 'Sem leitura';
                } else {
                    leituraFormatada = `${json[i].ultimaLeitura} ºC`;
                }

                historico.innerHTML += `
                    <tr>
                        <td>${json[i].nomeSensor}</td>
                        <td>${leituraFormatada}</td>
                        <td>${json[i].situacao}</td>
                        <td>${json[i].momento}</td>
                    </tr>`;
            }

        });

    } else if (resposta.status == 204) {
        historico.innerHTML = `
            <tr>
              <td>Não consta</td>
              <td>Sem leitura</td>
              <td>Não consta</td>
              <td>Não consta</td>
            </tr>`;

        console.log("Nenhum sensor ou leitura encontrada para esta câmara.");

    } else {
        historico.innerHTML += `
            <tr>
              <td>Não consta</td>
              <td>Sem leitura</td>
              <td>Não consta</td>
              <td>Não consta</td>
            </tr>`;

        console.log("Houve um erro ao tentar encontrar as camaras e sensores");

        resposta.text().then(texto => {
            console.error(texto);
        });
    }
}).catch(function (erro) {
    console.log(erro);
});


// LOCAL ONDE É REQUISITADO O HISTÓRICO PARA O GRÁFICO
fetch(`/grafico/sensor/historico/${empresaId}/${camaraVar}`, {
    method: "GET",
    headers: {
        "Content-Type": "application/json"
    }
}).then(function (resposta) {

    if (resposta.status == 200) {
        resposta.json().then(json => {

            let listaHoras = [];
            let linhasDoGrafico = [];
            let cores = ['blue', 'purple', 'green', 'orange', 'red', 'brown'];
            let primeiroSensor = json[0].nomeSensor;

            for (let i = 0; i < json.length; i++) {

                if (json[i].nomeSensor == primeiroSensor) {
                    listaHoras.push(json[i].horario);
                }

             
                let valorTemperatura;
                if (json[i].temperatura == 'Sem leitura') {
                    valorTemperatura = null;
                } else {
                    valorTemperatura = Number(json[i].temperatura);
                }

                let linhaEncontrada = null;
                for (let j = 0; j < linhasDoGrafico.length; j++) {
                    if (linhasDoGrafico[j].label == json[i].nomeSensor) {
                        linhaEncontrada = linhasDoGrafico[j];
                    }
                }

                if (linhaEncontrada != null) {
                    linhaEncontrada.data.push(valorTemperatura);
                } else {
                    linhasDoGrafico.push({
                        label: json[i].nomeSensor,
                        data: [valorTemperatura],
                        borderColor: cores[linhasDoGrafico.length % cores.length],
                        tension: 0.3,
                        spanGaps: false
                    });
                }
            }

            listaHoras = listaHoras.slice(-6);
            for (let i = 0; i < linhasDoGrafico.length; i++) {
                linhasDoGrafico[i].data = linhasDoGrafico[i].data.slice(-6);
            }

            const canvas = document.getElementById('graficoTemperatura');
            new Chart(canvas, {
                type: 'line',
                data: {
                    labels: listaHoras,
                    datasets: linhasDoGrafico
                },
                options: {
                    maintainAspectRatio: false,
                    scales: {
                        y: { min: 0, max: 10 }
                    }
                }
            });
        });
    }
}).catch(function (erro) {
    console.log(erro);
});
