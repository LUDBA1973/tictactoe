const { wincheck } = require("./wincheck");

function computerMove(board, computerSymbol, playerSymbol) {
    console.log("Computer's turn:");
    let COMmove = 0;

    // UC 7 - Win
    for (let i = 0; i < 9; i++) {
        if (board[i] !== "X" && board[i] !== "O") {
            let temp = board[i];
            board[i] = computerSymbol;
            if (wincheck(board) === 1) {
                COMmove = 1;
                break;
            }
            board[i] = temp;
        }
    }

    // UC 8 - Block
    if (COMmove === 0) {
        for (let i = 0; i < 9; i++) {
            if (board[i] !== "X" && board[i] !== "O") {
                let temp = board[i];
                board[i] = playerSymbol;
                if (wincheck(board) === 1) {
                    board[i] = computerSymbol;
                    COMmove = 1;
                    break;
                }
                board[i] = temp;
            }
        }
    }

    // UC 9 - Corners (0,2,6,8), UC 10 - Center (4), UC 11 - Sides (1,3,5,7)
    let edges = [0, 2, 6, 8, 4, 1, 3, 5, 7];
    if (COMmove === 0) {
        for (let i = 0; i < edges.length; i++) {
            let s = edges[i];
            if (board[s] !== "X" && board[s] !== "O") {
                board[s] = computerSymbol;
                break;
            }
        }
    }
}

module.exports = { computerMove };
