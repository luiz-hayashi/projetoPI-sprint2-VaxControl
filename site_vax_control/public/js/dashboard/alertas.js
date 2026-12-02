    // Função que mostra os alertas
    function mostrarAlertas() {

    // Pega a câmara escolhida no select
    let camara = document.getElementById("camara").value;

    // Pega a div onde os alertas serão mostrados
    let tabela = document.querySelector("tbody");

    // pega o id da empresa sessão
    var empresaId = sessionStorage.ID_EMPRESA;


    // LOCAL ONDE É REQUISITADO A LISTA DE CAMARAS E QUANTIDADE DE SENSORES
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

    for (let i = 0; i < json.length; i++) { let temperatura=json[i].temperatura; if (temperatura !='Inativo' ) {
      temperatura=`${json[i].temperatura} °C`; } tabela.innerHTML +=` <tr>
      <td>${temperatura}</td>
      <td>${json[i].camara}</td>
      <td>${json[i].nomeSensor}</td>
      <td>${json[i].momento}</td>
      <td>${json[i].horario}</td>
      <td>${json[i].descricao}</td>
      </tr>`;

      }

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

      // // Se escolher todas as câmaras, mostra os dois alertas
      // if (camara == "Todasa") {

      // tabela.innerHTML = `
      // <table>
        // <tr>
          // <th>Temperatura</th>
          // <th>Câmara</th>
          // <th>Sensor</th>
          // <th>Data</th>
          // <th>Horário</th>
          // <th>Descrição</th>
          // </tr>
        // </table>
      // `;

      // // Se escolher a câmara 2AB, mostra somente seu alerta
      // } else if (camara == "A") {

      // tabela.innerHTML = `
      // <table>
        // <tr>
          // <th>Temperatura</th>
          // <th>Câmara</th>
          // <th>Sensor</th>
          // <th>Data</th>
          // <th>Horário</th>
          // <th>Descrição</th>
          // </tr>

        // <tr>
          // <td>1 °C</td>
          // <td>2AB</td>
          // <td>Sensor1</td>
          // <td>10/10/2026</td>
          // <td>12:45</td>
          // <td>Sensor mudou para status inativo</td>
          // </tr>
        // </table> `;

      // // Se escolher a câmara 3DC, mostra somente seu alerta
      // } else if (camara == "D") {

      // tabela.innerHTML = `
      // `;
      // }
      }
