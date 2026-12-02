  function verDetalhesCamara(nomeCamara) {
    sessionStorage.NOME_CAMARA = nomeCamara;
    window.location.href = 'detalhesCamara.html';
  }

  // pega o elemento tbody
  const tabela = document.querySelector('tbody');

  // pega o id da empresa sessão
  var empresaId = sessionStorage.ID_EMPRESA;


  // LOCAL ONDE É REQUISITADO A LISTA DE CAMARAS E QUANTIDADE DE SENSORES
  fetch(`/camara/listarCamaras/${empresaId}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    }
  }
  ).then(function (resposta) {
    console.log("ESTOU NO THEN DO entra listarCamaras()!")

    if (resposta.ok) {
      console.log(resposta);
      resposta.json().then(json => {

        for (let i = 0; i < json.length; i++) {

          tabela.innerHTML += ` 
            <tr>
              <td>${json[i].nomeCamara}</td>
              <td>${json[i].qtdSensores}</td>
              <td class="td-botao"><button class="detalhes" onclick="verDetalhesCamara('${json[i].nomeCamara}')">Ver detalhes</button></td>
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

