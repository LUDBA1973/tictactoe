function wincheck(board) {
    let winner = 0;
    for (let i = 0; i < 3; i++) {
        // Check columns and rows
        if (board[i] === board[i + 3] && board[i] === board[i + 6]) {
            winner = 1;
        }
        if (board[i * 3] === board[i * 3 + 1] && board[i * 3] === board[i * 3 + 2]) {
            winner = 1;
        }
    }
    // Check diagonals
    if (board[0] === board[4] && board[0] === board[8]) {
        winner = 1;
    }
    if (board[2] === board[4] && board[2] === board[6]) {
        winner = 1;
    }
    return winner;
}

function tiecheck(board) {
    for (let i = 0; i < 9; i++) {
        if (board[i] !== "X" && board[i] !== "O") {
            return 0;
        }
    }
    return 1;
}

module.exports = { wincheck, tiecheck };
