export class GameModel {

    constructor() {

        // CONFIGURAÇÕES
        this.WORD_LENGTH = 5;
        this.MAX_ATTEMPTS = 6;

        this.POINT_CORRECT = 10;
        this.POINT_PRESENT = 5;

        // DICIONÁRIOS
        this.dictionary = {

            pt: [

                "TESTE",
                "DADOS",
                "PILHA",
                "SUITE",
                "LIVRO",
                "CASAS",
                "PEDRA",
                "SONHO",
                "PORTA",
                "PLANO",
                "TREVO",
                "VIDRO",
                "PRAIA",
                "NAVIO",
                "TINTA",
                "METAL",
                "FONTE",
                "FRUTA",
                "CHAVE",
                "ROUPA"
            ],

            en: [

                "CLEAN",
                "SMELL",
                "PRINT",
                "STACK",
                "LIGHT",
                "APPLE",
                "TRAIN",
                "BRICK",
                "GREEN",
                "HOUSE",
                "RIVER",
                "MUSIC",
                "PLANT",
                "STONE",
                "CLOUD",
                "DREAM",
                "HEART",
                "SHARE",
                "WHITE",
                "BLACK"
            ]
        };

        this.availableWords = [];
    }

    start(language) {

        this.language = language;

        this.resetAvailableWords();

        this.secretWord = this.getUniqueWord();

        this.currentRow = 0;
        this.currentCol = 0;

        this.score = 0;
        this.round = 1;

        this.gameOver = false;

        this.createBoard();
    }

    createBoard() {

        this.board = Array(this.MAX_ATTEMPTS)
            .fill()
            .map(() => Array(this.WORD_LENGTH).fill(""));
    }

    resetAvailableWords() {

        this.availableWords = this.dictionary[this.language]
            .filter(word => word.length === this.WORD_LENGTH);
    }

    getUniqueWord() {

        if (this.availableWords.length === 0) {
            this.resetAvailableWords();
        }

        const randomIndex = Math.floor(
            Math.random() * this.availableWords.length
        );

        const selectedWord = this.availableWords[randomIndex];

        // REMOVE PALAVRA JÁ USADA
        this.availableWords.splice(randomIndex, 1);

        return selectedWord;
    }

    addLetter(letter) {

        if (this.currentCol < this.WORD_LENGTH) {

            this.board[this.currentRow][this.currentCol] = letter;

            this.currentCol++;
        }
    }

    removeLetter() {

        if (this.currentCol > 0) {

            this.currentCol--;

            this.board[this.currentRow][this.currentCol] = "";
        }
    }

    getCurrentWord() {

        return this.board[this.currentRow].join("");
    }

    nextRow() {

        this.currentRow++;
        this.currentCol = 0;
    }

    isWin(word) {

        return word === this.secretWord;
    }

    isGameOver() {

        return this.currentRow >= this.MAX_ATTEMPTS;
    }

    evaluateWord(word) {

        let result = [];

        for (let i = 0; i < this.WORD_LENGTH; i++) {

            if (word[i] === this.secretWord[i]) {

                result.push("correct");

                this.score += this.POINT_CORRECT;
            }

            else if (this.secretWord.includes(word[i])) {

                result.push("present");

                this.score += this.POINT_PRESENT;
            }

            else {

                result.push("absent");
            }
        }

        return result;
    }

    nextRound() {

        this.round++;

        this.secretWord = this.getUniqueWord();

        this.currentRow = 0;
        this.currentCol = 0;

        this.createBoard();
    }

    getRemainingWords() {

        return this.availableWords.length;
    }
}
