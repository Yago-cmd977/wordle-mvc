export class GameView {

    drawBoard(rows, cols) {

        const board = document.getElementById("board");

        board.innerHTML = "";

        for (let row = 0; row < rows; row++) {

            const rowElement = document.createElement("div");

            rowElement.className = "row";

            for (let col = 0; col < cols; col++) {

                const tile = document.createElement("div");

                tile.className = "tile";

                tile.id = `tile-${row}-${col}`;

                rowElement.appendChild(tile);
            }

            board.appendChild(rowElement);
        }
    }

    updateTile(row, col, letter) {

        document.getElementById(
            `tile-${row}-${col}`
        ).innerText = letter;
    }

    paintTile(row, col, status) {

        document.getElementById(
            `tile-${row}-${col}`
        ).classList.add(status);
    }

    updateScore(score) {

        document.getElementById("score").innerText = score;
    }

    updateRound(round) {

        document.getElementById("round").innerText = round;
    }

    updateRemainingWords(remaining) {

        document.getElementById("remaining").innerText = remaining;
    }

    showGameScreen() {

        document.getElementById("start-screen").style.display = "none";

        document.getElementById("game-screen").style.display = "block";
    }

    showMessage(message) {

        document.getElementById("message").innerText = message;
    }

    clearBoard() {

        document.getElementById("board").innerHTML = "";
    }
}
