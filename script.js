const userInput = document.querySelector("input");
const submit = document.querySelector("button");
const guesses = document.querySelector(".guesses");
const remain = document.querySelector(".remain");
const display = document.querySelector(".displaymessage");
const data = document.querySelector(".data");

let randomNumber = parseInt(Math.random() * 100 + 1);
const p = document.createElement("p");
let countGuess = 1;
let playGame = true;

if (playGame) {
  submit.addEventListener("click", function (e) {
    e.preventDefault();
    const guess = parseInt(userInput.value);
    validateGuess(guess);
  });
}
function validateGuess(guess) {
  if (isNaN(guess)) {
    alert(`Please Enter a valid number`);
  } else if (guess < 1) {
    alert(`Please Enter the number greater than 0`);
  } else if (guess > 100) {
    alert(`Please Enter the number less than 100`);
  } else {
    if (countGuess > 10) {
      cleanUp(guess);
      displayMessage(`Game Over!`);
      endGame();
    } else {
      cleanUp(guess);
      checkGuessNumber(guess);
    }
  }
}
function checkGuessNumber(guess) {
  if (guess === randomNumber) {
    displayMessage(`Congratulations! You Guess The Correct Number`);
    endGame();
  } else if (guess > randomNumber) {
    displayMessage(`Your Guess is TOO High`);
  } else if (guess < randomNumber) {
    displayMessage(`Your Guess is TOO Low`);
  }
}
function cleanUp(guess) {
  userInput.value = "";
  guesses.innerHTML += `${guess}, `;
  countGuess++;
  remain.innerHTML = `${11 - countGuess}`;
}
function displayMessage(message) {
  display.innerHTML = `<h2>${message}</h2>`;
}
function endGame() {
  userInput.value = "";
  userInput.setAttribute("disabled", "");
  p.classList.add = "button";
  p.innerHTML = `<h2 id="newGame" style="border: 2px solid black;text-align: center; cursor: pointer;">Start New Game</h2>`;
  data.appendChild(p);
  playGame = false;
  newGame();
}
function newGame() {
  const newGame = document.querySelector("#newGame");
  newGame.addEventListener("click", function (e) {
    randomNumber = parseInt(Math.random() * 100 + 1);
    displayMessage("");
    guesses.innerHTML = "";
    countGuess = 1;
    remain.innerHTML = `${11 - countGuess}`;
    userInput.removeAttribute("disabled");
    data.removeChild(p);
    playGame = true;
  });
}
