// UC 1 - start fresh with a reset board
let board = ["", " ", " ", " ", " ", " ", " ", " ", " ", " "];
console.log("Board has been reset!");

// UC 2 - toss to check who plays first
let prompt = require("prompt-sync")();
let toss = prompt("choose heads or tails: ").toLocaleLowerCase();
let a = Math.floor(Math.random() * 2);
console.log("Coin toss result: " + a);
let coin= "";
if (a == 0) {
  coin = "heads";
}
else {
    coin = "tails";
}
if (toss === coin) {
    console.log("Player won the toss and plays first!");
} else {
    console.log("Computer won the toss and plays first!");
}