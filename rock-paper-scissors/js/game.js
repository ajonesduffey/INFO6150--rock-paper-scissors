"use strict";
(function() {

const rockButton = document.getElementById('rock');
const paperButton = document.getElementById('paper');
const scissorsButton = document.getElementById('scissors');
const choices = ['Rock', 'Paper', 'Scissors'];
const winsAgainst = {
    Rock: 'Scissors',
    Paper: 'Rock',
    Scissors: 'Paper'
};
const winningScore = 2;
let userScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const choices = ['Rock', 'Paper', 'Scissors'];
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

function getRoundWinner(userChoice, computerChoice) {
    if (userChoice === computerChoice) {
        return 'tie';
    }
    return winsAgainst[userChoice] === computerChoice ? 'user' : 'computer';
}
function resetGame() {
    userScore = 0;
    computerScore = 0;
}

function playRound(userChoice) {
    const computerChoice = getComputerChoice();
    const roundWinner = getRoundWinner(userChoice, computerChoice);

    console.log(`User choice: ${userChoice}`);
    console.log(`Computer choice: ${computerChoice}`);

    if (roundWinner === 'tie') {
        console.log("It's a tie this round!");
    } else if (roundWinner === 'user') {
        userScore++;
        console.log('User wins this round!');
    } else {
        computerScore++;
        console.log('Computer wins this round!');
    }
    console.log(`Score - User: ${userScore}, Computer: ${computerScore}`);

    if (userScore === winningScore) {
        console.log('User wins the game!');
        resetGame();
    } else if (computerScore === winningScore) {
        console.log('Computer wins the game!');
        resetGame();
    }
}

rockButton.addEventListener('click', () => playRound('Rock'));
paperButton.addEventListener('click', () => playRound('Paper'));
scissorsButton.addEventListener('click', () => playRound('Scissors'));
})();