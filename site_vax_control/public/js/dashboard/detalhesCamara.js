// id do grafico 
const grafico = document.getElementById('div_grafico');

// pega o nome da camara e do sensor sessão
var sensorVar = sessionStorage.NOME_SENSOR;
var empresaId = sessionStorage.ID_EMPRESA;
var camaraVar = sessionStorage.NOME_CAMARA;

let graficoLinha = null; // guarda o gráfico para ser reaproveitado 
let ultimoGrafico = ''; 

function verDetalhesCamara(camaraId) {
    window.location.href = 'detalhesCamara.html';
}

// pega o elemento tbody
const kpis = document.getElementById('indicadores-kpi');
const historico = document.querySelector('tbody');
document.getElementById('titulo-camara').innerHTML = `${camaraVar}`;

function atualizarGrafico() {
    fetch(`/grafico/sensor/historico/${empresaId}/${camaraVar}`, { cache: 'no-store' })
        .then(function (resposta) {
            if (resposta.status === 204) return [];
            if (!resposta.ok) throw new Error(`Erro ${resposta.status} ao buscar o histórico`);
            return resposta.json();
        })
        .then(function (json) {
            if (json.length === 0) return;
            if (JSON.stringify(json) === ultimoGrafico) return; // ADICIONADO: nada mudou
            ultimoGrafico = JSON.stringify(json); // ADICIONADO

            const cores = ['blue', 'purple', 'green', 'orange', 'red', 'brown'];
            const primeiroSensor = json[0].nomeSensor;
            const listaHoras = [];
            const valoresPorSensor = {};

            for (const item of json) {
                if (item.nomeSensor === primeiroSensor) {
                    listaHoras.push(item.horario);
                }
                if (!valoresPorSensor[item.nomeSensor]) {
                    valoresPorSensor[item.nomeSensor] = [];
                }
                const semValor = item.temperatura === null || item.temperatura === 'Sem leitura';
                valoresPorSensor[item.nomeSensor].push(semValor ? null : Number(item.temperatura));
            }

            const labels = listaHoras.slice(-6);
            const datasets = Object.keys(valoresPorSensor).map(function (nome, i) {
                return {
                    label: nome,
                    data: valoresPorSensor[nome].slice(-6),
                    borderColor: cores[i % cores.length],
                    tension: 0.3,
                    spanGaps: false
                };
            });

            if (graficoLinha === null) {
                graficoLinha = new Chart(document.getElementById('graficoTemperatura'), {
                    type: 'line',
                    data: { labels, datasets },
                    options: {
                        maintainAspectRatio: false,
                        scales: {
                            y: {
                                min: 0,
                                max: 10,
                                title: { display: true, text: "Temperatura (°C)" }
                            }
                        }
                    }
                });
            } else {
                graficoLinha.data.labels = labels;
                graficoLinha.data.datasets = datasets;
                graficoLinha.update();
            }
        })
        .catch(function (erro) {
            console.error(erro);
        });
}


function atualizarKpis() {
    fetch(`/camara/buscarCamara/${empresaId}/${camaraVar}`, { cache: 'no-store' })
        .then(function (resposta) {
            if (resposta.status === 204) return [];
            if (!resposta.ok) throw new Error(`Erro ${resposta.status} ao buscar os KPIs`);
            return resposta.json();
        })
        .then(function (json) {
            const dados = json[0] || {};
            kpis.innerHTML = `
                <div class="card">
                    <p>Quantidade de sensores</p>
                    <h2>${dados.qtdSensores ?? '—'}</h2>
                </div>
                <div class="card">
                    <p>Sensores Ativos</p>
                    <h2>${dados.qtdAtivos ?? '—'}</h2>
                </div>
                <div class="card">
                    <p>Sensores Inativos</p>
                    <h2>${dados.qtdInativos ?? '—'}</h2>
                </div>`;
        })
        .catch(function (erro) {
            console.error(erro);
        });
}


function atualizarTabela() { 
    fetch(`/camara/buscarSensoresPorCamara/${empresaId}/${camaraVar}`, { cache: 'no-store' })
        .then(function (resposta) {
            if (resposta.status === 204) return [];
            if (!resposta.ok) throw new Error(`Erro ${resposta.status} ao listar sensores`);
            return resposta.json();
        })
        .then(function (json) {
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
        })
        .catch(function (erro) {
            console.error(erro);
        });
}


atualizarKpis(); 
atualizarTabela();
atualizarGrafico();

setInterval(atualizarKpis, 5000); 
setInterval(atualizarTabela, 5000);
setInterval(atualizarGrafico, 5000);