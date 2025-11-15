'use strict';
// console.log(document.querySelector(".message").textContent);

// document.querySelector(".number").textContent = 23; // textContent is uesd to get the inside text of the element
// console.log(document.querySelector(".number").textContent);

// document.querySelector(".score").textContent = 10;
// console.log(document.querySelector(".score").textContent);

// document.querySelector(".guess").value = 12; // .value is used to get the value of the input field
// console.log(document.querySelector(".guess").value);

let secretNumber = Math.trunc(Math.random() * 20) + 1;
let scoreNumber = 20;
let highScoreNumber = 0;

document.querySelector('.check').addEventListener('click', function () {
  const guessedNumber = Number(document.querySelector('.guess').value);
// User guessed the correct number
  if (guessedNumber === secretNumber) {
    document.querySelector('.message').textContent = '🤞 correct Number!';
    document.querySelector('.highscore').textContent = highScoreNumber;
    document.querySelector('body').style.backgroundColor = '#60b347'; // inline style
    document.querySelector('.number').style.width = '30rem'; // inline style
    document.querySelector('.number').textContent = guessedNumber;
    if (scoreNumber > highScoreNumber){
        highScoreNumber = scoreNumber;
        document.querySelector('.highscore').textContent = highScoreNumber;
    }
  }
  // User didn't enter a number or entered a number outside the range of 1 and 20
  else if (!guessedNumber || guessedNumber < 1 || guessedNumber > 20) {
    document.querySelector('.message').textContent = '⛔ Please enter a number between 1 and 20!';
  }
  // User guessed a number that is too high
  else if (guessedNumber - secretNumber >= 5) {
    if (scoreNumber > 1) {
      document.querySelector('.message').textContent = 'Too high!';
      scoreNumber -= 1;
      document.querySelector('.score').textContent = scoreNumber;
    } else {
      document.querySelector('.message').textContent = 'You lost the game!';
    }
  } 
  // User guessed a number that is higher than the secret number but less than 5 points away
  else if (
    guessedNumber - secretNumber >= 1 &&
    guessedNumber - secretNumber < 5
  ) {
    if (scoreNumber > 1) {
      document.querySelector('.message').textContent = 'high!';
      scoreNumber -= 1;
      document.querySelector('.score').textContent = scoreNumber;
    } else {
      document.querySelector('.message').textContent = 'You lost the game!';
      document.querySelector('.score').textContent = 0;
    }
  } 
  // User guessed a number that is too low
  else if (secretNumber - guessedNumber >= 5) {
    if (scoreNumber > 1) {
      document.querySelector('.message').textContent = 'Too low!';
      scoreNumber -= 1;
      document.querySelector('.score').textContent = scoreNumber;
    } else {
      document.querySelector('.message').textContent = 'You lost the game!';
      document.querySelector('.score').textContent = 0;
    }
  } 
  // User guessed a number that is lower than the secret number but less than 5 points away
  else if (
    secretNumber - guessedNumber >= 1 &&
    secretNumber - guessedNumber < 5
  ) {
    if (scoreNumber > 1) {
      document.querySelector('.message').textContent = 'low!';
      scoreNumber -= 1;
      document.querySelector('.score').textContent = scoreNumber;
    } else {
      document.querySelector('.message').textContent = 'You lost the game!';
      document.querySelector('.score').textContent = 0;
    }
  } 
});


document.querySelector('.again').addEventListener('click', function(){
    document.querySelector('body').style.backgroundColor = "#222";
    document.querySelector('.number').style.width = '30rem';
    document.querySelector('.number').textContent = '?';
    scoreNumber = 20;
    document.querySelector('.score').textContent = scoreNumber;
    document.querySelector('.message').textContent = 'Start guessing...';
    document.querySelector('.guess').value = '';
    secretNumber = Math.trunc(Math.random() * 20) + 1;
})