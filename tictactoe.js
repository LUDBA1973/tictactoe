// UC 1 - start fresh with a reset board
let board = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
console.log("Board has been reset!");

// UC 2 - toss to check who plays first
let prompt = require("prompt-sync")();
let toss = prompt("choose heads or tails: ").toLocaleLowerCase();
let a = Math.floor(Math.random() * 2);
console.log("Coin toss result: " + a);
let coin= "";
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
// UC 3 - choose X or O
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
    console.log("Player chose symbol: " + playerSymbol);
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

// UC 4 - display the board
console.log("\nCurrent Board:");
for (let i = 0; i < 9; i += 3) {
    console.log(board[i] + " | " + board[i + 1] + " | " + board[i + 2]);
}

// player chooses a position to place their symbol
while (true) {
    let cell = Number(prompt("Choose an available cell (1-9): "));
    if (cell >= 1 && cell <= 9 && board[cell - 1] !== "X" && board[cell - 1] !== "O") {
        board[cell - 1] = playerSymbol;
        break;
    } else {
        console.log("Cell unavailable ");
    }
}   
console.log("\nUpdated Board:");
for (let i = 0; i < 9; i += 3) {
    console.log(board[i] + " | " + board[i + 1] + " | " + board[i + 2]);
}

// UC 5 - check for win or draw and change the turn
let winner = 0;
for (let i = 0; i < 3; i++) {
    // check rows and columns
    if (board[i] === board[i + 3] && board[i] === board[i + 6]) {
        winner = 1;
    }
    if (board[i * 3] === board[i * 3 + 1] && board[i * 3] === board[i * 3 + 2]) {
        winner = 1;
    }
}
// check diagonals
if (board[0] === board[4] && board[0] === board[8]) {
    winner = 1;
}
if (board[2] === board[4] && board[2] === board[6]) {
    winner = 1;
}

// Check for tie
let tie = 1;
for (let i = 0; i < 9; i++) {
    if (board[i] !== "X" && board[i] !== "O") {
        tie = 0;
        break;
    }
}

if (winner === 1) {
    console.log(turn + " won the game!");
} else if (tie === 1) {
    console.log("Game ended in a Tie!");
} else {
    if (turn === "player") {
        turn = "computer";
    } else {
        turn = "player";
    }
    console.log("Next turn:", turn);
}