"use strict";

/*
let hasDriversLicense = false;
const passTest = true;

passTest ? hasDriverLicense = true : hasDriversLicense = false;
hasDriversLicense ? console.log("I can drive") : hasDriversLicense = false;

function logger(firstWord, secondWord) {
    const sentence = `Hello World! I can now use functions with ${firstWord} and ${secondWord} words!`;
    return sentence;
}

// calling / running / invoking function

const firstSentence = logger("Hello", "World");
console.log(firstSentence);

// Function declaration
const age1 = calcAge(1999);

function calcAge(birthYear) {
    return 2024 - birthYear;
}

console.log(calcAge(1999));

// Function expression
const age2 = calcAge2(1999);

const calcAge2 = function (birthYear) {
    return 2024 - birthYear;
} 

console.log(calcAge2(1999));

// Function expression
const calcAge2 = function (birthYear) {
    return 2024 - birthYear;
}
const age2 = calcAge2(1999);

// Arrow function
const calcAge3 = birthYear => 2024 - birthYear;
console.log(calcAge3(1999));

const calcAge4 = (birthYear, currentYear) => {
    return birthYear - currentYear;
};

const age3 = calcAge4(2024, 1999);
console.log(age3);

function avgAge(ageArray) {
    let i = 0;
    let sumAge = 0;
    while (i < ageArray.length) {
        sumAge += ageArray[i];
        i += 1;
    }
    return sumAge / ageArray.length;
}

const ages = [1, 2, 3, 4, 5, 6, 7, 8, 9];
console.log(ages[-1]); // Does not work :()


const patrick = {
    firstName: "Patrick",
    lastName: "Patalong",
    age: 2024 - 1999,
    job: "jobless",
    friends: ["Emma", "Pia", "Leon"]
};

// Bracket version

//const nameKey = "Name";
//console.log(patrick["first" + nameKey]);
//console.log(patrick["last" + nameKey]);

// Dot retrieval
//console.log(patrick.lastName);

//const interestedIn = prompt("What do you want to know about Patrick?")
//patrick[interestedIn] ? console.log(patrick[interestedIn]) : console.log("Not an property");

console.log(`${patrick.firstName} has ${patrick["friends"].length}, and his best friend is called ${patrick["friends"][0]}.`)


const patrick = {
    firstName: "Patrick",
    lastName: "Patalong",
    birthYear: 1999,
    job: "jobless",
    friends: ["Emma", "Pia", "Leon"],
    hasDriverLicense: true,

    calcAge: function () {
        this.age = 2024 - this.birthYear;
        return this.age;
    },

    getSummary: function () {
        return `${this.firstName} is a ${this.calcAge()}-year old ${this.job}, and he has ${this.hasDriverLicense ? "a" : "no"} driver's license`
    }
};

// console.log(`${patrick.firstName} is a ${patrick.calcAge()}-year old ${patrick.job}, and he has ${patrick.hasDriverLicense ? "a" : "no"} driver's license`);
console.log(patrick.getSummary());


const mark = {
    fullName: "Mark Miller",
    mass: 78,
    height: 1.69,

    calcBMI: function () {
        this.bmi = this.mass / (this.height * this.height);
        return this.bmi;
    }
}

const john = {
    fullName: "John Smith",
    mass: 92,
    height: 1.95,

    calcBMI: function () {
        this.bmi = this.mass / (this.height * this.height);
        return this.bmi;
    }
}

if (mark.calcBMI() < john.calcBMI()) {
    console.log(`${john.fullName}'s BMI (${john.bmi}) is higher than ${mark.fullName}'s (${mark.bmi})`)
} else if (mark.bmi === john.bmi) {
    console.log(`${john.fullName}'s BMI (${john.bmi}) is the same as ${mark.fullName}'s (${mark.bmi})`)
} else {
    console.log(`${john.fullName}'s BMI (${john.bmi}) is lower ${mark.fullName}'s (${mark.bmi})`)
}

const calcTip = function (bill) {
  return bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;
};

 Write your code below. Good luck! 🙂 

const bills = [22, 295, 176, 440, 37, 105, 10, 1100, 86, 52];
const tips = [];
const totals = [];

for (let i = 0; i < bills.length; i++) {
  tips.push(calcTip(bills[i]));
  totals.push(bills[i] + tips[i]);
}

console.log(tips, totals);

function calcAverage(arr) {
  if (typeof arr === "object") {
    let arrSum = 0;
    for (let i = 0; i < arr.length; i++) {
      arrSum += arr[i];
    }
    if (arrSum !== "NaN") {
      return arrSum / arr.length;
    } else {
      console.log("Not summable!");
    }
  } else {
    console.log("Not an array!");
  }
}

console.log(calcAverage([22, 295, 176, 440, 37, 105, 10, 1100, 86, 52]));
*/
