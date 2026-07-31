function getComputerChoice() {
  let compChoices = ["rock", "paper", "scissors"];
//useless line so i removed it
  return compChoices[Math.floor(Math.random() * compChoices.length)];
}

function playRound(playerSelection, computerSelection) {
  if (playerSelection === "rock") {
    if (computerSelection === "rock") {
      return "it's a tie";
    } else if (computerSelection === "paper") {
      return "computer wins";
    } else if (computerSelection === "scissors") {
      return "you win";
    }
  } else if (playerSelection === "paper") {
    if (computerSelection === "paper") {
      return "it's a tie";
    } else if (computerSelection === "rock") {
      return "you win";
    } else if (computerSelection === "scissors") {
      return "computer wins";
    }
  } else if (playerSelection === "scissors") {
    if (computerSelection === "scissors") {
      return "it's a tie";
    } else if (computerSelection === "rock") {
      return "computer wins";
    } else if (computerSelection === "paper") {
      return "you win";
    }
  }
}

//conexion js html, with gemini help

const inputElement = document.getElementById("input-rps"); //variables to connect the html with js
const buttonElement = document.getElementById("button");
const resultBox = document.querySelector(".result-box");


buttonElement.addEventListener("click", function() { //this is like a trigger, and all the code is in there, why? to prevent the game to start before i put something in there
    const playerSelection = inputElement.value.toLowerCase().trim(); // this is going to reset the input text to rock, imagine if i put Rock, ROCK, rOcK etc... this code is going to reset to the normal one, which is rock

    if (playerSelection !== "rock" && playerSelection !== "paper" && playerSelection !== "scissors") { //answer validation
        resultBox.innerHTML = "<p style='color: red;'>Please write rock, paper or scissors!</p>";
        return; 
    }

    const computerSelection = getComputerChoice(); //chooses the computer answer
    const result = playRound(playerSelection, computerSelection);

    resultBox.innerHTML = `
        <p>You choosed: <strong>${playerSelection}</strong></p>
        <p>Computer choice: <strong>${computerSelection}</strong></p>
        <P>Result: <strong>${result}</strong></p>
    `;
    
    inputElement.value = "";
});