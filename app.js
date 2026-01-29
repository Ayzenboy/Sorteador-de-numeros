function sortear() {
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let quantidadeDe = parseInt(document.getElementById('de').value);
    let quantidadeAte = parseInt(document.getElementById('ate').value);

    let sorteados = [];
    let numero;

    if(quantidadeDe > quantidadeAte){
        alert('O campo "do número" não pode ser maior que o "Até o número"')
        return;
    }
    if( quantidade > (quantidadeAte - quantidadeDe + 1)) {
        alert('O intervalo de números nos campos "DO" ao "Até" esta muito pequeno')
        return;
    }
    for (let i = 0; i < quantidade; i++){
        numero = obterNumerosSorteados(quantidadeDe, quantidadeAte);
    
    while (sorteados.includes(numero)){
        numero = obterNumerosSorteados(quantidadeDe, quantidadeAte);
    }
         
        sorteados.push(numero);
    }
    
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados:  ${sorteados} </label>`
    alterarStatusBotao();
}

function obterNumerosSorteados(min, max) {
    return Math.floor(Math.random() * (max - min) + min);

}

function alterarStatusBotao() {
    let botao = document.getElementById('btn-reiniciar');
    
    if (botao.classList.contains('container__botao-desabilitado')){
        botao.classList.remove('container__botao-desabilitado');
        botao.classList.add('container__botao');
    } else {
        botao.classList.add('container__botao');
        botao.classList.remove('container__botao-desabilitado');
    }

}

function reiniciar(){
document.getElementById('quantidade').value = '';
document.getElementById('de').value = '';
document.getElementById('ate').value = '';
document.getElementById('resultado').innerHTML = '<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>'
alterarStatusBotao();
}
