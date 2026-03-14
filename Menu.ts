import readlinesync = require('readline-sync');
import { colors } from './src/util/Colors';
import { Conta } from './src/model/Conta';
import { ContaCorrente } from './src/model/ContaCorrente';
import { ContaPoupanca } from './src/model/ContaPoupanca';
import { ContaController } from './src/controller/ContaController';

export function main() {

    let contas : ContaController = new ContaController();

let opcao, numero, agencia, tipo, saldo, limite, aniversario, valor, numeroDestino: number;
    let titular: string;
    const tiposContas = ['Conta Corrente', 'Conta Poupança'];

      //testes
    const contacorrente: ContaCorrente = new ContaCorrente (2,123,1, "Mariana", 15000, 1000);
    contacorrente.visualizar();
    contacorrente.sacar(2000);
    contacorrente.visualizar();
    contacorrente.depositar(1000);
    contacorrente.visualizar();

    const contapoupanca: ContaPoupanca = new ContaPoupanca (3, 123, 2, "Victor", 1000, 10);
    contapoupanca.visualizar();
    contapoupanca.sacar(200);
    contapoupanca.visualizar();
    contapoupanca.depositar(1000);
    contapoupanca.visualizar();

    keyPress();//solução erro de leitura de testes
    //fim dos testes

    while (true) {

        console.log(colors.bg.black, colors.fg.yellow,
            '*************************************************');
        console.log('                                                 ');
        console.log('               BANCO DO BRAZIL COM Z             ');
        console.log('                                                 ');
        console.log('*************************************************');
        console.log('                                                 ');
        console.log('           1. Criar conta                        ');
        console.log('           2. Listar todas as contas             ');
        console.log('           3. Buscar conta por numero            ');
        console.log('           4. Atualizar dados da conta           ');
        console.log('           5. Apagar conta                       ');
        console.log('           6. Sacar                              ');
        console.log('           7. Depositar                          ');
        console.log('           8. Transferir valores entre contas    ');
        console.log('           9. Sair                               ');
        console.log('                                                 ');
        console.log('*************************************************');
        console.log('                                                 ', 
            colors.reset);

        console.log('Entre com a opção desejada:');
        opcao = readlinesync.questionInt("");

        if (opcao === 9) {
            console.log(colors.fg.greenstrong,
                '\nBanco do Brasil com Z - o seu futuro começa aquí!');
            sobre();
            console.log(colors.reset, "");
            process.exit(0); 
        }

        switch (opcao) {
            case 1:
                console.log(colors.fg.whitestrong,
                    "\n\nCriar conta\n\n", colors.reset);

                console.log("Digite o número da agência: ");
                agencia = readlinesync.questionInt("");

                console.log("Digite o nome do Titular da Conta: ");
                titular = readlinesync.question("");

                console.log("Digite o tipo da Conta: ");
                tipo = readlinesync.keyInSelect(tiposContas, "", {cancel: false}) + 1;
            
                console.log("Digite o Saldo da conta (R$): ");
                saldo = readlinesync.questionFloat("");

                switch (tipo) {
                    case 1:
                        console.log("Digite o limite da Conta (R$): ");
                        limite = readlinesync.questionFloat("");
                        contas.cadastrar(
                            new ContaCorrente(contas.gerarNumero(), agencia, tipo, titular,
                            saldo, limite));
                        break;
                    case 2:
                        console.log("Digite o dia do aniversário da Conta Poupança: ");
                        aniversario = readlinesync.questionInt("");
                        contas.cadastrar(new ContaPoupanca(contas.gerarNumero(), agencia, 
                        tipo, titular, saldo, aniversario));
                        break;
                }

                keyPress()
                break;
            case 2:
                console.log(colors.fg.whitestrong,
                    "\n\nListar as Contas", colors.reset);

                    contas.listarTodas();

                keyPress()
                break;
            case 3:
                console.log(colors.fg.whitestrong,
                    "\n\nConsultar dados da conta - por número", colors.reset);

                    console.log("Digite o número da Conta: ");
                    numero = readlinesync.questionInt("");
                    contas.procurarPorNumero(numero);

                keyPress()
                break;
            case 4:
                console.log(colors.fg.whitestrong,
                    "\n\nAtualizar dados da conta\n\n", colors.reset);

                console.log("Digite o número da Conta: ");
                numero = readlinesync.questionInt("");

                let conta = contas.buscarNoArray(numero);

                if (conta != null) {

                    console.log("Digite o número da agência: ");
                    agencia = readlinesync.questionInt("");

                    console.log("Digite o Nome do Titular da conta: ");
                    titular = readlinesync.question("");

                    tipo = conta.tipo;

                    console.log("\nDigite o Saldo da conta (R$): ");
                    saldo = readlinesync.questionFloat("");

                    switch (tipo) {
                        case 1: 
                            console.log("Digite o limite da Conta (R$): ");
                            limite = readlinesync.questionFloat("");
                            contas.atualizar(new ContaCorrente(numero, agencia, tipo, titular,
                                saldo, limite));
                            break;
                        case 2:
                            console.log("Digite o dia do aniversário da Conta Poupança: ");
                            aniversario = readlinesync.questionInt("");
                            contas.atualizar(new ContaPoupanca(numero, agencia, tipo, titular,
                                saldo, aniversario));
                            break;
                    }

            }else{
                console.log(colors.fg.red, "\n Conta numero: " + numero 
                + " não encontrada!", colors.reset);
            }

                keyPress()
                break;
            case 5:
                console.log(colors.fg.whitestrong,
                    "\n\nApagar una conta\n\n",colors.reset);

                console.log("Digite o número da Conta: ");
                numero = readlinesync.questionInt("");
                contas.deletar(numero);

                keyPress()
                break;
            case 6:
                console.log(colors.fg.whitestrong,
                    "\n\nSaque\n\n", colors.reset);

                console.log("Digite o número da Conta: ");
                numero = readlinesync.questionInt("");

                console.log("Digite o valor do Saque (R$): ");
                valor = readlinesync.questionFloat("");
                
                contas.sacar(numero, valor);

                keyPress()
                break;
            case 7:
                console.log(colors.fg.whitestrong,
                    "\n\nDepósito\n\n", colors.reset);

                console.log("Digite o número da Conta: ");
                numero = readlinesync.questionInt("");

                console.log("Digite o valor do Depósito (R$): ");
                valor = readlinesync.questionFloat("");

                contas.depositar(numero, valor);

                keyPress()
                break;
            case 8:
                console.log(colors.fg.whitestrong,
                    "\n\nTransferência entre contas\n\n", colors.reset);
                
                console.log("Digite o número da Conta de Origem: ");
                numero = readlinesync.questionInt("");

                console.log("Digite o número da Conta de Destino: ");
                numeroDestino = readlinesync.questionInt("");

                console.log("Digite o valor da Transferência (R$): ");
                valor = readlinesync.questionFloat("");

                contas.transferir(numero, numeroDestino, valor);

                keyPress()
                break;
            default:
                console.log(colors.fg.whitestrong,
                    "\nOpção Inválida!\n", colors.reset);

                keyPress()
                break;
        }
    }
}

function sobre(): void {
    console.log("\n**************************************");
    console.log("Projeto Desenvolvido por: ");
    console.log("José Javier Obregon - joseo@genstudents.org");
    console.log("https://github.com/DUDABLER");
    console.log("**************************************");
}

function keyPress(): void {
    console.log(colors.reset, "");
    console.log("\nPressione enter para continuar...");
    readlinesync.prompt();
}

main();