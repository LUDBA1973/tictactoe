// UC 1 - start fresh with a reset board
let board = ["", " ", " ", " ", " ", " ", " ", " ", " ", " "];
console.log("Board has been reset!");

// UC 2 - toss to check who plays first
let prompt = require("prompt-sync")();
let toss = prompt("choose heads or tails: ").toLocaleLowerCase();
let a = Math.floor(Math.random() * 2);
console.log("Coin toss result: " + a);
let coin= "";
// UC 3 - choose X or O
let turn ="";
if (a == 0) {
  coin = "heads";
}
else {
    coin = "tails";
}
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
}
else {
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