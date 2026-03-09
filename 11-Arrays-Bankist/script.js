'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

// Data
const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
};

const accounts = [account1, account2, account3, account4];

// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

// Initialisation
const createUsernames = function (accs) {
  accs.forEach(function (acc) {
    acc.username = acc.owner
      .toLowerCase()
      .split(' ')
      .map(name => name[0])
      .join('');
  });
};
createUsernames(accounts);

// Useable functions

const displayMovements = function (acc) {
  containerMovements.innerHTML = '';

  acc.movements.forEach(function (mov, i) {
    const type = mov > 0 ? 'deposit' : 'withdrawal';

    const html = `
      <div class="movements__row">
          <div class="movements__type movements__type--${type}">${i} ${type}</div>
          <div class="movements__value">${mov}</div>
        </div>
    `;
    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
};

const calcDisplayBalance = function (acc) {
  acc.Balance = acc.movements.reduce((acc, cur) => acc + cur, 0);
  labelBalance.textContent = `${acc.Balance}`;
};

const calcDisplayInOutInterest = function (acc) {
  const calcIn = acc.movements
    .filter(mov => mov > 0)
    .reduce((acc, mov) => acc + mov);
  labelSumIn.textContent = `${calcIn}`;

  const calcOut = acc.movements
    .filter(mov => mov < 0)
    .reduce((acc, mov) => acc + mov);
  labelSumOut.textContent = `${Math.abs(calcOut)}`;

  const calcInterest = acc.movements
    // filtrates all negative out + where interest is < 1.
    .filter(mov => mov > 100 / acc.interestRate)
    .map(deposit => (deposit * acc.interestRate) / 100)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumInterest.textContent = `${calcInterest}`;
};

const updateUI = function (acc) {
  //Display movements
  displayMovements(acc);

  //display Balance
  calcDisplayBalance(acc);

  //Display Summary
  calcDisplayInOutInterest(acc);
};

const transferMoney = function (acc) {
  const transferAmount = Number(inputTransferAmount.value);
  const accountTransfering = accounts.find(
    acc => acc.username === inputTransferTo.value
  );

  if (
    transferAmount > 0 &&
    transferAmount <= Number(acc.Balance) &&
    accountTransfering.username !== acc.username &&
    accountTransfering
  ) {
    // Shift money from a to b
    acc.movements.push(-transferAmount);
    accountTransfering.movements.push(transferAmount);

    // Update UI
    updateUI(acc);
  } else {
    alert('Not enough money or wrong person or negative transfer amount');
  }
};

const deleteAccount = function (acc) {
  if (
    inputCloseUsername.value === acc.username &&
    acc.pin === Number(inputClosePin.value)
  ) {
    const index = accounts.findIndex(
      acc => acc.username === currentAccount.username
    );
    accounts.splice(index, 1);

    // Welcome Message
    labelWelcome.textContent = `Successfully deleted!`;
    containerApp.style.opacity = 0;
    inputCloseUsername.value = inputClosePin.value = '';
  }
};

// Event handler

// Username designator
let currentAccount = '';

btnLogin.addEventListener('click', function (e) {
  // Prevent form from submitting
  e.preventDefault();

  // find the person to whom the username belongs
  currentAccount = accounts.find(
    acc => acc.username === inputLoginUsername.value
  );

  // check if PIN correct
  if (currentAccount?.pin === Number(inputLoginPin.value)) {
    // Display UI and Welcome message

    // Welcome Message
    labelWelcome.textContent = `Welcome back, ${currentAccount.owner}`;
    containerApp.style.opacity = 1;

    // Clear input fields
    inputLoginUsername.value = inputLoginPin.value = '';
    inputLoginPin.blur();
    inputLoginUsername.blur();

    // Update UI
    updateUI(currentAccount);
  } else {
    alert('Wrong PIN or username');
  }
});

btnTransfer.addEventListener('click', function (e) {
  e.preventDefault();
  transferMoney(currentAccount);
});

btnClose.addEventListener('click', function (e) {
  e.preventDefault();

  deleteAccount(currentAccount);
});
/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES

const currencies = new Map([
  ['USD', 'United States dollar'],
  ['EUR', 'Euro'],
  ['GBP', 'Pound sterling'],
]);

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

const eurToUsd = 1.1;
const movementsInUsd = movements.map(function (mov) {
  return mov * eurToUsd;
});
// console.log(movementsInUsd);

/////////////////////////////////////////////////
