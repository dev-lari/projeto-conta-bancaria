import readlinesync = require('readline-sync')
import { ContaCorrente } from './src/model/ContaCorrente';
import { ContaPoupanca } from './src/model/ContaPoupanca';
import { colors } from './src/util/Colors';
import { Conta } from './src/model/Conta';

export function main(){

    let opcao: number;

    //Objeto da Classe ContaCorrente: 
    const contacorrente: ContaCorrente = new ContaCorrente (2,123,1,"Mariana", 1500, 1000);
    contacorrente.visualizar();
    contacorrente.sacar(2000);
    contacorrente.visualizar();
    contacorrente.depositar(1000);
    contacorrente.visualizar();

    //Objeto da Classe ContaPoupanca: 
    const contapoupanca: ContaPoupanca = new ContaPoupanca(3, 123, 2, "Victor", 1000, 10);
    contapoupanca.visualizar();
    contapoupanca.sacar(200);
    contapoupanca.visualizar();
    contapoupanca.depositar(1000);
    contapoupanca.visualizar();

    while(true){
        console.log( colors.bg.black, colors.fg.yellow,"********************************************");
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
        console.log("                                            ", colors.fg.greenstrong);

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 9){
            console.log("\nBanco do Brazil com Z - O seu futuro começa aqui!\n")
            sobre()
            console.log(colors.reset,"");
            process.exit(0);
        }

        switch(opcao) {
            case 1: 
            console.log(colors.fg.whitestrong, "\n\n Criar conta\n\n", colors.reset)
            keyPress()
            break;

            case 2:
                console.log(colors.fg.whitestrong,"\n\n Listar todas as contas\n\n", colors.reset)
                keyPress()
                break

            case 3: 
                console.log(colors.fg.whitestrong,"\n\n Buscar conta por numero\n\n", colors.reset)
                keyPress()
                break

            case 4:
                console.log(colors.fg.whitestrong,"\n\n Atualizar dados da conta - por número \n\n", colors.reset)
                keyPress()
                break

            case 5: 
                console.log(colors.fg.whitestrong,"\n\n Apagar uma conta \n\n", colors.reset)
                keyPress()
                break
            
            case 6:
                console.log(colors.fg.whitestrong,"\n\n Saque\n\n", colors.reset)
                keyPress()
                break

            case 7: 
                console.log(colors.fg.whitestrong,"\n\nDepósito\n\n", colors.reset)
                keyPress()
                break

            case 8:
                console.log(colors.fg.whitestrong,"\n\nTransferência entre contas\n\n", colors.reset)
                keyPress()
                break

            default:
                console.log(colors.fg.whitestrong,"\nOpção inválida!\n", colors.reset)
                keyPress()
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

function keyPress(): void{
    console.log(colors.reset, "");
    console.log("\nPressione enter para continuar...");
    readlinesync.prompt();
}