const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function perguntar(pergunta) {
  return new Promise(resolve => rl.question(pergunta, resolve));
}

async function main() {
    const winsHeroi = parseInt(await perguntar("Digite o número de vitórias do herói: "));
    const lossesHeroi = parseInt(await perguntar("Digite o número de derrotas do herói: "));

    let saldoPartidas = winsHeroi - lossesHeroi;
    nivelHeroi = '';

    if (saldoPartidas <= 10) {
        nivelHeroi = "Ferro";
    } else if (saldoPartidas > 10 && saldoPartidas <= 20) {
        nivelHeroi = "Bronze";
    }
    else if (saldoPartidas > 20 && saldoPartidas <= 50) {
        nivelHeroi = "Prata";
    } else if (saldoPartidas > 50 && saldoPartidas <= 80) {
        nivelHeroi = "Ouro";
    } else if (saldoPartidas > 80 && saldoPartidas <= 90) {
        nivelHeroi = "Platina";
    } else if (saldoPartidas > 90 && saldoPartidas <= 100) {
        nivelHeroi = "Lendario";
    } else {
        nivelHeroi = "Imortal";
    }

    console.log("O Herói com saldo de partidas: " + saldoPartidas + " está no nível de " + nivelHeroi);

    rl.close();
}

main();