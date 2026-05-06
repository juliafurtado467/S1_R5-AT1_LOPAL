let numero = Number(prompt("Digite um número:"));

if (isNaN(numero)) {
    alert("insira um número válido!");
} else {
    let mensagem = `Tabuada do ${numero}:   `;
    
    for (let i = 1; i <= 10; i++) {
        mensagem += `${numero} x ${i} = ${numero * i} | `;
    }
    
    alert(mensagem);
}