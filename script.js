
let cells = document.querySelectorAll(".cell");

let statusText = document.querySelector("#status");

let resetBtn = document.querySelector("#reset");

let popup = document.querySelector("#resultPopup");

let resultTitle = document.querySelector("#resultTitle");

let resultMessage = document.querySelector("#resultMessage");

let trophy = document.querySelector("#trophy");

let playAgain = document.querySelector("#playAgain");

let confettiBox = document.querySelector("#confetti");

let playerX = document.querySelector("#playerX");

let playerO = document.querySelector("#playerO");

let turn = "X";

let gameOver = false;


// Winning combinations

let winPatterns = [

    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]

];


// Change active player

function changePlayer() {

    playerX.classList.toggle("active", turn === "X");

    playerO.classList.toggle("active", turn === "O");

}


// Cell click event

cells.forEach((cell) => {

    cell.addEventListener("click", () => {

        if (cell.innerText !== "" || gameOver) {
            return;
        }

        cell.innerText = turn;

        cell.classList.add(turn.toLowerCase());

        cell.disabled = true;

        checkWinner();

        if (!gameOver) {

            turn = turn === "X" ? "O" : "X";

            statusText.innerText =
                "Player " + turn + "'s Turn ♡";

            changePlayer();

        }

    });

});


// Winner checking

function checkWinner() {

    for (let pattern of winPatterns) {

        let a = cells[pattern[0]].innerText;

        let b = cells[pattern[1]].innerText;

        let c = cells[pattern[2]].innerText;


        if (a !== "" && a === b && b === c) {

            gameOver = true;

            pattern.forEach((index) => {

                cells[index].classList.add("winner");

            });

            showResult(
                "Player " + a + " Wins!",
                "Congratulations! You are the champion ♡",
                "🏆"
            );

            createConfetti();

            return;

        }

    }


    // Draw checking

    let draw = [...cells].every((cell) => {

        return cell.innerText !== "";

    });


    if (draw) {

        gameOver = true;

        showResult(
            "It's a Draw!",
            "Amazing match! Try again ♡",
            "🤝"
        );

    }

}


// Show result popup

function showResult(title, message, emoji) {

    resultTitle.innerText = title;

    resultMessage.innerText = message;

    trophy.innerText = emoji;

    statusText.innerText = "Game Over ♡";

    popup.classList.add("show");

}


// Confetti effect

function createConfetti() {

    let colors = [
        "#eab9d0",
        "#cbb8e8",
        "#f6d5e5",
        "#d9c5f0"
    ];

    for (let i = 0; i < 80; i++) {

        let piece = document.createElement("div");

        piece.classList.add("confetti");

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        confettiBox.appendChild(piece);

        setTimeout(() => {

            piece.remove();

        }, 4500);

    }

}


// Reset game

function resetGame() {

    cells.forEach((cell) => {

        cell.innerText = "";

        cell.disabled = false;

        cell.classList.remove(
            "x",
            "o",
            "winner"
        );

    });

    turn = "X";

    gameOver = false;

    statusText.innerText = "Player X's Turn ♡";

    popup.classList.remove("show");

    confettiBox.innerHTML = "";

    changePlayer();

}


// Restart button

resetBtn.addEventListener("click", resetGame);


// Play Again button

playAgain.addEventListener("click", resetGame);


// Initial player

changePlayer();
