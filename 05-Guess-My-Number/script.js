'use strict';

/*
console.log(document.querySelector('.message').textContent);
displayMessage( 'Correct Number!';

document.querySelector('.number').textContent = 13;
document.querySelector('.score').textContent = 10;

document.querySelector('.guess').value = 23;
*/

let correctNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;
document.querySelector('.score').textContent = score;

const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};

document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);

  // When the player tries to check again after fail
  if (score === 0) {
    displayMessage('Press ´Again!`');
  } else {
    //When there is no input
    if (!guess) {
      displayMessage('NaN');
    } else {
      // When player wins
      if (guess === correctNumber) {
        displayMessage('Correct Number!');
        document.querySelector('body').style.backgroundColor = '#60b347';
        document.querySelector('.number').textContent = correctNumber;
        document.querySelector('.number').style.width = '30rem';

        if (highscore < score) {
          document.querySelector('.highscore').textContent = score;
          highscore = score;
        }
      }

      //When wrong guess
      else {
        //When guess is to big
        if (score > 1) {
          displayMessage(guess > correctNumber ? 'Too High!' : 'Too Low!');
        }
        //When no more tries
        else {
          displayMessage('You lost the game!');
          document.querySelector('.score').textContent = 0;
        }
        score--;
        document.querySelector('.score').textContent = score;
      }
    }
  }
});

document.querySelector('.again').addEventListener('click', function () {
  // Initializing secret number
  correctNumber = Math.trunc(Math.random() * 20) + 1;
  score = 20;
  //Initializing display
  document.querySelector('.score').textContent = String(score);
  displayMessage('Guess my number!');
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.number').textContent = '?';
  document.querySelector('.number').style.width = '15rem';
  document.querySelector('.guess').value = '';
});
