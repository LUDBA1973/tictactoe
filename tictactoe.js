while (true) {
// UC 1 - start fresh with a reset board
let board = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
console.log("Board has been reset!");

// UC 2 - toss to check who plays first
let prompt = require("prompt-sync")();
let toss = prompt("choose heads or tails: ").toLowerCase();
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
function wincheck() {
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
return winner;
}
// UC 12 - play till game is over
while (true) {
// UC 4 - display the board
console.log("\nCurrent Board:");
for (let i = 0; i < 9; i += 3) {
    console.log(board[i] + " | " + board[i + 1] + " | " + board[i + 2]);
}
if (turn === 'player') {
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
} 
// computer turn to choose a position to place its symbol
else {
    console.log("Computer's turn:");
        let COMmove = 0;
// UC 7 - check if computer can win and play that move
        for (let i = 0; i < 9; i++) {
            if (board[i] !== "X" && board[i] !== "O") {
                let a = board[i];
                board[i] = computerSymbol;
                if (wincheck() === 1) {
                    COMmove = 1;
                    break;
                } 
                board[i] = a;
            }
        }
// UC 8 - check if player can win and block that move
        if (COMmove === 0) {
            for (let i = 0; i < 9; i++) {
                if (board[i] !== "X" && board[i] !== "O") {
                    let a = board[i];
                    board[i] = playerSymbol;
                    if (wincheck() === 1) {
                        board[i] = computerSymbol;
                        COMmove = 1;
                        break;
                    }
                    board[i] = a;
                }
            }
        }   
// UC 9 - take one of the corners if available
        if (COMmove === 0) {
            if(board[0]=== "1") {
                board[0] = computerSymbol;
                COMmove = 1;
            }
            else if(board[2]=== "3") {
                board[2] = computerSymbol;
                COMmove = 1;
            }
            else if(board[6]=== "7") {
                board[6] = computerSymbol;
                COMmove = 1;
            }   
            else if(board[8]=== "9") {
                board[8] = computerSymbol;
                COMmove = 1;
            }   
        }
// UC 10 - take the center if available
        if (COMmove === 0) {
            if(board[4]=== "5") {
                board[4] = computerSymbol;
                COMmove = 1;
            }
        }
// UC 11 - take one of the sides if available
        if (COMmove === 0) {
            if(board[1]=== "2") {
                board[1] = computerSymbol;
                COMmove = 1;
            }
            else if(board[3]=== "4") {
                board[3] = computerSymbol;
                COMmove = 1;
            }
            else if(board[5]=== "6") {
                board[5] = computerSymbol;
                COMmove = 1;
            }
            else if(board[7]=== "8") {
                board[7] = computerSymbol;
                COMmove = 1;
            }
        }
    }
console.log("\nUpdated Board:");
for (let i = 0; i < 9; i += 3) {
    console.log(board[i] + " | " + board[i + 1] + " | " + board[i + 2]);
}

// UC 5 - check for win or draw and change the turn
let winner = wincheck();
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
    break;
} else if (tie === 1) {
    console.log("Game ended in a Tie!");
    break;
} else {
    if (turn === "player") {
        turn = "computer";
    } else {
        turn = "player";
    }
    console.log("Next turn:", turn);
}
}
// play again prompt
let playAgain = prompt("Do you want to play again? (yes/no): ").toLowerCase();
if (playAgain !== "yes" && playAgain !== "") {
    console.log("Thanks for playing!");
    break;
}
}