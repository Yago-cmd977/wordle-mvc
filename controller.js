import { GameModel } from "./model.js";
import { GameView } from "./view.js";

const model = new GameModel();

const view = new GameView();

// BOTÕES
document
    .getElementById("btn-pt")
    .addEventListener("click", () => startGame("pt"));

document
    .getElementById("btn-en")
    .addEventListener("click", () => startGame("en"));

// INICIAR JOGO
function startGame(language) {

    model.start(language);

    view.showGameScreen();

    view.drawBoard(
        model.MAX_ATTEMPTS,
        model.WORD_LENGTH
    );

    updateGameInfo();

    if (language === "pt") {

        view.showMessage(
            "Adivinhe a palavra de 5 letras"
        );
    }

    else {

        view.showMessage(
            "Guess the 5-letter word"
        );
    }
}

// EVENTOS DE TECLADO
window.addEventListener("keydown", handleKeyboardInput);

function handleKeyboardInput(event) {

    if (model.gameOver) return;

    const key = event.key.toUpperCase();

    // LETRAS
    if (/^[A-Z]$/.test(key)) {

        handleLetterInput(key);
    }

    // APAGAR
    else if (key === "BACKSPACE") {

        handleBackspace();
    }

    // ENTER
    else if (key === "ENTER") {

        submitWord();
    }
}

function handleLetterInput(letter) {

    model.addLetter(letter);

    view.updateTile(
        model.currentRow,
        model.currentCol - 1,
        letter
    );
}

function handleBackspace() {

    model.removeLetter();

    view.updateTile(
        model.currentRow,
        model.currentCol,
        ""
    );
}

function submitWord() {

    const word = model.getCurrentWord();

    // BLOQUEIA PALAVRA INCOMPLETA
    if (word.length !== model.WORD_LENGTH) {

        return;
    }

    const result = model.evaluateWord(word);

    paintResult(result);

    updateGameInfo();

    // VITÓRIA
    if (model.isWin(word)) {

        alert("Acertou!");

        startNextRound();

        return;
    }

    model.nextRow();

    // DERROTA
    if (model.isGameOver()) {

        alert(
            "Fim de jogo! Palavra: "
            + model.secretWord
        );

        model.gameOver = true;
    }
}

function paintResult(result) {

    for (let index = 0; index < result.length; index++) {

        view.paintTile(
            model.currentRow,
            index,
            result[index]
        );
    }
}

function startNextRound() {

    model.nextRound();

    view.drawBoard(
        model.MAX_ATTEMPTS,
        model.WORD_LENGTH
    );

    updateGameInfo();
}

function updateGameInfo() {

    view.updateScore(model.score);

    view.updateRound(model.round);

    view.updateRemainingWords(
        model.getRemainingWords()
    );
}
