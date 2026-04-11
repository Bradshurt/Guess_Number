let randomNumber = Math.floor(Math.random() * 100) + 1;

const main = document.querySelector("main");
const guesses = document.querySelector(".guesses");
const lastResult = document.querySelector(".lastresult");
const low0rHi = document.querySelector(".low0rhi");
const presentation = document.querySelector(".presentation");
const startGame = document.querySelector(".start_game");
const form = document.querySelector(".form");
const restartClose = document.querySelector(".restart_close");

const guessSubmit = document.querySelector(".guesssubmit");
const guessField = document.querySelector(".guessfield");
const resultParas = document.querySelector(".resultparas");
const alertBox = document.querySelector(".alert");
const show = document.querySelector('.show');

let guessCount = 1;
const previousGuesses = [];
let resetButton;


function checkGuess () {
    const userGuess = Number(guessField.value);
    previousGuesses.push(userGuess);
    resultParas.classList.add("active_result");
    guesses.textContent = `${previousGuesses.length === 1 ? "Proposition précédente :" : "Propositions précédentes :"} ${previousGuesses.join("; ")}`;
    const remaining = 10 - guessCount;
    show.textContent =`Il vous reste ${remaining} ${(remaining) === 1 ? "essai !": "essais !"}`;

    if (userGuess === randomNumber) {
        lastResult.textContent = "Bravo, vous avez trouvé le nombre !";
        lastResult.classList.add("success", "reset");
        lastResult.classList.remove("error");
        low0rHi.textContent = "";
        low0rHi.classList.add("reset");
        low0rHi.classList.remove("error", "info");

        setGameOver();
    } else if (guessCount === 10) {
        lastResult.textContent = "!!! vous avez perdu !!!";
        setGameOver();
    } else {
        lastResult.textContent = "Faux !";
        lastResult.classList.add("error")
        if (userGuess < randomNumber) {
            low0rHi.textContent = "Le nombre saisi est trop petit !";
            low0rHi.classList.add("info");
        } else if (userGuess > randomNumber) {
            low0rHi.textContent = "Le nombre saisi est trop grand !";
            low0rHi.classList.add("info");
        }
    }

    guessCount++;
    guessField.value = "";
    guessField.focus();
}

function verifyInputValu(value) {
    if (value <1 || value > 100) {
        alertBox.textContent = "Veuillez saisir un nombre entre 1 et 100 !";
        alertBox.classList.add("active");
        guessField.value = "";
        guessField.focus();
        return false;
    };
    alertBox.textContent = "";
    alertBox.classList.remove("active");
    return true;
}

function handlePart(){
    const value = Number(guessField.value);
    if(!verifyInputValu(value)) return;
    checkGuess();
}
guessSubmit.addEventListener('click', handlePart);

guessField.addEventListener("keydown", (e) => {
    if(e.key === "Enter") {
        handlePart();
    }
});

startGame.addEventListener("click", () => {
    form.classList.add("active_form");
    presentation.classList.add("hide_presentation");
})


function setGameOver() {
    guessField.disabled = true;
    guessSubmit.disabled = true;
    restartClose.classList.add("display");
    handleButton = document.querySelectorAll(".restart_close button");
    handleButton.forEach(element => {
        if(element.value === "restart"){
            const restart = document.querySelector(".restart_game");
            restart.addEventListener('click', resetGame);
        } else if(element.value === "close"){
            const close = document.querySelector(".close_game");
            close.addEventListener('click', () =>{
                form.classList.remove("active_form");
                resultParas.classList.remove("active_result");
                restartClose.classList.remove("display");
                presentation.classList.remove("hide_presentation");
                resetGame();
            })
        }
    });
    
}

function resetGame() {
    guessCount = 1;

    const resetParas = document.querySelectorAll(".resultparas p");
    for (const resetPara of resetParas) {
        resetPara.textContent = "";
    }

    restartClose.classList.remove("display");

    guessField.disabled = false;
    guessSubmit.disabled = false;
    guessField.value = "";

    alertBox.textContent = "";
    alertBox.classList.remove("active");
    resultParas.classList.remove("active_result");
    lastResult.classList.add("reset");
    lastResult.classList.remove("success", "error");
    low0rHi.classList.add("reset");
    low0rHi.classList.remove("info");

    randomNumber = Math.floor(Math.random() * 100) + 1;
    previousGuesses.length = 0;
    guessField.focus();

}