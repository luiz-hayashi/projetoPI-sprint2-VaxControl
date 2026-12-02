    //  id do grafico 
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

            grafico.innerHTML = `<span style="display: block; margin-top: 80px;" class="texto-kpi-detalhes">Não há dados!</span>
`;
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

                    historico.innerHTML += `
                    <tr>
                    <td>${json[i].nomeSensor}</td>
                    <td>${json[i].temperatura} ºC</td>
                    <td>${json[i].momento}</td>
                    </tr>`;
                }

            });

        } else if (resposta.status == 204) {
            historico.innerHTML = `
            <tr>
              <td>Não consta</td>
              <td>Não consta</td>
              <td>Não consta</td>
            </tr>`;

            console.log("Nenhum sensor ou leitura encontrada para esta câmara.");

        } else {

            historico.innerHTML += `
            <tr>
              <td>Não consta</td>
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




    const canvas = document.getElementById('graficoTemperatura');

    const graficoTemperatura = new Chart(canvas, {
        type: 'line',
        data: {

            labels: ['12:30', '12:35', '12:40', '12:45'],
            datasets: [{
                label: 'Sensor01-A',
                data: [5, 5.2, 4.8, 1],
                borderColor: 'blue',
                tension: 0.3,
            },

            {
                label: 'Sensor02-A',
                data: [3.8, 4.1, 4.0, 10],
                borderColor: 'purple',
                tension: 0.3,
            },
            {
                label: 'Sensor03-A',
                data: [4.5, 4.7, 4.3, 4.6],
                borderColor: 'green',
                tension: 0.3,

            },
            {
                label: 'Sensor04-A',
                data: [null, null, null, null],
                borderColor: 'gray',
                spanGaps: false
            },

            ]
        },

        options: {
            maintainAspectRatio: false,
            scales: {
                y: {
                    min: 0,
                    max: 10
                }
            },

        }
    }
    );
