const prompt = require("prompt-sync")();

function gameSetup() {
    let toss = prompt("choose heads or tails: ").toLowerCase();
    let a = Math.floor(Math.random() * 2);
    let coin = a == 0 ? "heads" : "tails";
    let turn = "";

    if (toss === coin) {
        turn = "player";
        console.log("Player won the toss and plays first!");
    } else {
        turn = "computer";
        console.log("Computer won the toss and plays first!");
    }

    let playerSymbol = "";
    let computerSymbol = "";

    if (turn === "player") {
        let choice = prompt("Choose your symbol (X or O): ").toUpperCase();
        if (choice === "X") {
            playerSymbol = "X";
            computerSymbol = "O";
        } else {
            playerSymbol = "O";
            computerSymbol = "X";
        }
    } else {
        let choice = Math.floor(Math.random() * 2);
        if (choice === 0) {
            computerSymbol = "X";
            playerSymbol = "O";
        } else {
            computerSymbol = "O";
            playerSymbol = "X";
        }
        console.log("Computer chose symbol: " + computerSymbol);
    }

    console.log("Player symbol: " + playerSymbol + ", Computer symbol: " + computerSymbol);
    return { turn, playerSymbol, computerSymbol };
}

module.exports = { gameSetup };
