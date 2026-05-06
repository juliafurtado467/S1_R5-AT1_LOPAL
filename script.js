let soma = 0;
let quantidadeNumeros = 0;
let numero;

do {
    numero = Number(prompt("Digite um número:"));

    // Verifica se o número é válido e diferente de zero
    if (!isNaN(numero) && numero !== 0) {
        soma += numero;
        quantidadeNumeros += 1;
    }
} while (numero !== 0); // Repete até que o número seja 0"

let media =  soma / quantidadeNumeros 

alert(`Foram digitados ${quantidadeNumeros} números. A soma é ${soma} e a média é ${media}.`);