let board = [];
let currentPlayer = "X";

for (let i = 0; i < 5; i++) {
    board[i] = [];
    for (let j = 0; j < 5; j++) {
        board[i][j] = ".";
    }
}

function displayBoard() {
    let result = "";
    for (let i = 0; i < 5; i++) {
        result += board[i].join(" ") + "\n";
    }
    document.getElementById("board").innerText = result;
}

function play() {
    let r = parseInt(document.getElementById("row").value);
    let c = parseInt(document.getElementById("col").value);

    if (board[r][c] === ".") {
        board[r][c] = currentPlayer;
        if (checkWin(r, c)) {
            displayBoard();
            alert("Người chơi " + currentPlayer + " thắng!");
            return;
        }
        currentPlayer = (currentPlayer === "X") ? "O" : "X";
        displayBoard();
    } else {
        alert("Ô này đã có rồi, chọn ô khác!");
    }
}

function checkWin(r, c) {
    let directions = [
        [0,1], [1,0], [1,1], [1,-1] // ngang, dọc, chéo
    ];
    for (let [dr, dc] of directions) {
        let count = 1;

        let i = r + dr, j = c + dc;
        while (i >= 0 && i < 5 && j >= 0 && j < 5 && board[i][j] === currentPlayer) {
            count++; i += dr; j += dc;
        }

        i = r - dr; j = c - dc;
        while (i >= 0 && i < 5 && j >= 0 && j < 5 && board[i][j] === currentPlayer) {
            count++; i -= dr; j -= dc;
        }

        if (count >= 3) return true;
    }
    return false;
}

displayBoard();