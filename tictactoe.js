const prompt = require("prompt-sync")();
const { gameSetup } = require("./setup");
const { wincheck, tiecheck } = require("./wincheck");
const { computerMove } = require("./commove");


// Callback function to print the board
function showBoard(board) {
    console.log("Board:");
    for (let i = 0; i < 9; i += 3) {
        console.log(board[i] + " | " + board[i + 1] + " | " + board[i + 2]);
    }
}

// Plays one turn and runs the callback after
function handleTurn(board, turn, playerSymbol, computerSymbol, showBoard) {
    if (turn === "player") {
        while (true) {
            let cell = Number(prompt("Choose an available cell (1-9): "));
            if (cell >= 1 && cell <= 9 && board[cell - 1] !== "X" && board[cell - 1] !== "O") {
                board[cell - 1] = playerSymbol;
                break;
            } else {
                console.log("Cell unavailable");
            }
        }
    } else {
        computerMove(board, computerSymbol, playerSymbol);
    }
    showBoard(board);
}

while (true) {
    let board = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
    console.log("Board has been reset!");

    let { turn, playerSymbol, computerSymbol } = gameSetup();
    showBoard(board);

    while (true) {
        handleTurn(board, turn, playerSymbol, computerSymbol, showBoard);

        if (wincheck(board) === 1) {
            console.log(turn + " won the game!");
            break;
        } else if (tiecheck(board) === 1) {
            console.log("Game ended in a Tie!");
            break;
        } else {
            turn = turn === "player" ? "computer" : "player";
            console.log("Next turn:", turn);
        }
    }

    let again = prompt("\nPlay again? (yes/no): ").toLowerCase();
    if (again !== "yes" && again !== "y") {
        console.log("Thanks for playing!");
        break;
    }
}
