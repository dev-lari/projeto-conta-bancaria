import readlinesync = require('readline-sync')

export function main(){
    let opcao: number;
    while(true){
        console.log("********************************************");
        console.log("                                            ");
        console.log("         BANCO DO BRAZIL COM Z              ");
        console.log("                                            ");
        console.log("********************************************");
        console.log("       1- Criar conta                       ");
        console.log("       2- Listar todas as Contas            ");
        console.log("       3- Buscar conta por numero           ");
        console.log("       4- Atualizar dados da conta          ");
        console.log("       5- Apagar conta                      ");
        console.log("       6- Sacar                             ");
        console.log("       7- Depositar                         ");
        console.log("       8- Transferir valores entre contas   ");
        console.log("       9- Sair                              ");
        console.log("                                            ");
        console.log("********************************************");
        console.log("                                            ");

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 9){
            console.log("\nBanco do Brazil com Z - O seu futuro começa aqui!\n")
            sobre()
            process.exit(0);
        }

        switch(opcao) {
            case 1: 
            console.log("\n\n Criar conta\n\n")
            break;

            case 2:
                console.log("\n\n Listar todas as contas\n\n")
                break

            case 3: 
                console.log("\n\n Buscar conta por numero\n\n")
                break

            case 4:
                console.log("\n\n Atualizar dados da conta - por número \n\n")
                break

            case 5: 
                console.log("\n\n Apagar uma conta \n\n")
                break
            
            case 6:
                console.log("\n\n Saque\n\n")
                break

            case 7: 
                console.log("\n\nDepósito\n\n")
                break

            case 8:
                console.log("\n\nTransferência entre contas\n\n")
                break

            default:
                console.log("\nOpção inválida!\n")
                break
            }

    }
}
export function sobre(): void{
                console.log("***********************************************");
                console.log("Projeto desenvolvido por: Larissa de Souza     ")
                console.log("Generation Brasil - larissap@genstudents.org   ")
                console.log("github.com/dev-lari/projeto-conta-bancaria     ")
            }

main();