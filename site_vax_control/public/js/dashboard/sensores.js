
  function verDetalhesSensor(nomeSensor, nomeCamara) {
    // Salva o nome do sensor clicado na sessão
    sessionStorage.NOME_SENSOR = nomeSensor;
    sessionStorage.NOME_CAMARA = nomeCamara;

    window.location.href = 'detalheSensores.html';
  }


  // pega o elemento tbody
  const tabela = document.querySelector('tbody');

  // pega o id da empresa sessão
  var empresaId = sessionStorage.ID_EMPRESA;


  // LOCAL ONDE É REQUISITADO A LISTA DE SENSORES
  fetch(`/camara/listarSensores/${empresaId}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    }
  }
  ).then(function (resposta) {
    console.log("ESTOU NO THEN DO entra listarSensores()!")

    if (resposta.ok) {
      console.log(resposta);
      resposta.json().then(json => {

        for (let i = 0; i < json.length; i++) {
          let classe = 'class="status inativo"';

          if (json[i].situacao == 'Ativo') {
            classe = 'class="status ativo"';
          }

          tabela.innerHTML += ` 
          <tr>
            <td>${json[i].nomeSensor}</td>
            <td>
              <span ${classe}></span>
              ${json[i].situacao}
            </td>
            <td>${json[i].camara}</td>
            <td>
              <button class="botao-detalhes" onclick="verDetalhesSensor('${json[i].nomeSensor}', '${json[i].camara}')">Ver Detalhes</button>
            </td> 
          </tr>
          `;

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

  // BOTAO FILTRAR -> DESEJAVEL
  // BOTAO PESQUISAR -> DESEJAVAL
