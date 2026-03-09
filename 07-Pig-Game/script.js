'use strict';

//All important buttons on website
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
const btnNew = document.querySelector('.btn--new');

// Nice picture of dice
const dicePicture = document.querySelector('.dice');

// All important informations about players
const scorePlayer1 = document.querySelector('#score--0');
const scorePlayer2 = document.getElementById('score--1');
const currentScorePlayer1 = document.querySelector('#current--0');
const currentScorePlayer2 = document.querySelector('#current--1');
const player1 = document.querySelector('.player--0');
const player2 = document.querySelector('.player--1');

let score = [0, 0];
let playingPlayer = 0;
let currentScore = 0;
let playing = true;
const winPoints = 100;

// All important informations about game
const init = function () {
  score = [0, 0];
  playingPlayer = 0;
  currentScore = 0;
  playing = true;

  document
    .querySelector(`.player--${playingPlayer}`)
    .classList.remove('player--winner');

  dicePicture.classList.add('hidden');

  currentScorePlayer1.textContent = 0;
  currentScorePlayer2.textContent = 0;
  scorePlayer1.textContent = 0;
  scorePlayer2.textContent = 0;

  document.querySelector(`.player--0`).classList.add('player--active');
  document.querySelector(`.player--1`).classList.remove('player--active');
};

init();

// DRY
const switchPlayer = function () {
  currentScore = 0;
  document.querySelector(`#current--${playingPlayer}`).textContent = 0;
  document
    .querySelector(`.player--${playingPlayer}`)
    .classList.remove('player--active');
  document
    .querySelector(`.player--${(playingPlayer + 1) % 2}`)
    .classList.add('player--active');
  playingPlayer = (playingPlayer + 1) % 2;
};

const rollDice = function () {
  if (playing) {
    // Display dice after first throw
    if (dicePicture.classList.contains('hidden')) {
      dicePicture.classList.remove('hidden');
    }

    const diceThrow = Math.trunc(Math.random() * 6) + 1;
    if (diceThrow !== 1) {
      currentScore += diceThrow;
    } else {
      switchPlayer();
    }
    document.querySelector(`#current--${playingPlayer}`).textContent =
      currentScore;
    dicePicture.src = `dice-${diceThrow}.png`;
  }
};

const holdScore = function () {
  if (playing) {
    score[playingPlayer] += currentScore;
    document.querySelector(`#score--${playingPlayer}`).textContent =
      score[playingPlayer];
    if (score[playingPlayer] >= winPoints) {
      document
        .querySelector(`.player--${playingPlayer}`)
        .classList.add('player--winner');
      dicePicture.classList.add('hidden');
      playing = false;
    } else {
      switchPlayer();
    }
  }
};

btnRoll.addEventListener('click', rollDice);

btnHold.addEventListener('click', holdScore);

btnNew.addEventListener('click', init);
