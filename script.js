alert('Olá! Bem-vindo ao jogo do Número Secreto');

let chute;
let numeroMaximo = parseInt(prompt('Digite o número máximo para o jogo.'));
let numeroSecreto = parseInt(Math.random() * numeroMaximo + 1);
let contador = 0;

while (chute != numeroSecreto) {
    contador++;

    chute = parseInt(prompt(`Digite um número entre 1 e ${numeroMaximo}`));

    if (chute == numeroSecreto) {

        let palavraTentativa = contador == 1 ? 'tentativa' : 'tentativas';

        alert(`Parabéns! Você acertou o número secreto (${numeroSecreto}) em ${contador} ${palavraTentativa}.`);
    }

    else {
        let palavraMaiorMenor = chute < numeroSecreto ? 'maior' : 'menor';
        alert(`O número secreto é ${palavraMaiorMenor}`);
    }
}

