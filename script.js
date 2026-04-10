let randomNumber = Math.floor(Math.random() * 100) + 1;

const main = document.querySelector("main");
const guesses = document.querySelector(".guesses");
const lastResult = document.querySelector(".lastresult");
const low0rHi = document.querySelector(".low0rhi");

const guessSubmit = document.querySelector(".guesssubmit");
const guessField = document.querySelector(".guessfield");
const alert = document.querySelector(".alert");
const show = document.querySelector('.show');

let guessCount = 1;
const previousGuesses = [];
let resetButton;


function checkGuess () {
    const userGuess = Number(guessField.value);
    previousGuesses.push(userGuess);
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
        alert.textContent = "Veuillez saisir un nombre entre 1 et 100 !";
        alert.classList.toggle("active");
        guessField.value = "";
        guessField.focus();
        return false;
    };
    alert.textContent = "";
    alert.classList.remove("active")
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

function setGameOver() {
    guessField.disabled = true;
    guessSubmit.disabled = true;
    resetButton = document.createElement("button");
    resetButton.classList.add("reset_button");
    resetButton.textContent = "Démarrer une nouvelle partie";
    main.appendChild(resetButton);
    resetButton.addEventListener('click', resetGame);
}

function resetGame() {
    guessCount = 1;

    const resetParas = document.querySelectorAll(".resultparas p");
    for (const resetPara of resetParas) {
        resetPara.textContent = "";
    }

    resetButton.remove();

    guessField.disabled = false;
    guessSubmit.disabled = false;
    guessField.value = "";

    lastResult.classList.add("reset");
    lastResult.classList.remove("success", "error");
    low0rHi.classList.add("reset");
    low0rHi.classList.remove("info");

    randomNumber = Math.floor(Math.random() * 100) + 1;
    previousGuesses.length = 0;
    guessField.focus();

}