let exibir = false;
let informacoes = '<div class="div_informacoes"> <h2 class="info-titulo"> Informações sobre as taxas </h2>  <p><b>Risco de exposição: 100%</b>, considerando que ambientes não monitorados tem constantes variações. É usado para converter as doses perdidas em um prejuízo financeiro. </p> <p> <b> Taxa de descarte: 41.4%</b>, com base em análises de rede de frio e documentadas na SciELO. É usada para calcular a quantidade de doses que precisarão ser descartadas com base em uma ocorrência com temperatura</p> </div> '
function exibirInformacoes() {
    if (exibir == false) {
        exibir = true;
        div_info.innerHTML = informacoes;
    }
    else {
        exibir = false;
        div_info.innerHTML = '';
    }
}


function calcular() {

    let quantidade_vacina = Number(ipt_qtdDoses.value);
    let quantidade_lotes = Number(ipt_qtdLote.value);
    let valor_dose = Number(ipt_valorDose.value);

    let qntd_total = quantidade_vacina * quantidade_lotes;

    let valor_perdido = Number(qntd_total * valor_dose);

    div_msg.innerHTML =
        `Isso representa um prejuízo invisível de <b>R$${valor_perdido.toFixed(2)}</b> em seu estoque. <br>
         Ao implementar nossa solução de monitoramento contínuo, este é o valor estimado que sua operação deixará de perder, transformando risco em receita garantida.`;

}
