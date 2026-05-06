let opcao;

do {
    opcao = Number(prompt( "Escolha uma opção:| 1 - Inserir produto | 2 - Listar produtos |3 - Sair"));

    switch (opcao) {
        case 1:
            // retorna ao menu 
            break;
        case 2:
            // retorna ao menu 
            break;
        case 3:
            alert("Sistema encerrado");
            break;
        default:
            alert("Opção inválida. Digite 1, 2 ou 3.");
    }
} while (opcao !== 3);