'use strict';

/*
const Person = function (firstName, birthYear) {
  // Instances properties
  this.firstName = firstName;
  this.birthYear = birthYear;
};

const patrick = new Person('Patrick', 1999);
console.log(patrick);

console.log(patrick instanceof Person);

// Prototypes
Person.prototype.calcAge = function () {
  console.log(2024 - this.birthYear);
};

patrick.calcAge();
console.log(patrick.__proto__);

Person.prototype.species = 'Homo Sapiens';
console.log(patrick.species);

console.log(patrick.hasOwnProperty('firstName'));
console.log(patrick.hasOwnProperty('species'));







Your tasks: 
1. Use a constructor function to implement a 'Car'. A car has a 'make' and a 
'speed' property. The 'speed' property is the current speed of the car in 
km/h 
2. Implement an 'accelerate' method that will increase the car's speed by 10, 
and log the new speed to the console 
3. Implement a 'brake' method that will decrease the car's speed by 5, and log 
the new speed to the console 
4. Create 2 'Car' objects and experiment with calling 'accelerate' and 
'brake' multiple times on each of them 
Test data: 
§ Data car 1: 'BMW' going at 120 km/h 
§ Data car 2: 'Mercedes' going at 95 km/h 
GOOD LUCK 


const Car = function (make, speed) {
  this.speed = speed;
  this.make = make;
};

Car.prototype.accelerate = function () {
  this.speed += 10;
};

Car.prototype.break = function () {
  this.speed -= 5;
};

const bmw = new Car('BMW', 120);
const mercedes = new Car('Mercedes', 95);

bmw.accelerate();
bmw.accelerate();
bmw.accelerate();
console.log(bmw);

mercedes.break();
mercedes.break();
mercedes.break();
mercedes.break();
mercedes.break();
mercedes.break();
console.log(mercedes);



class PersonCl {
  constructor(firstName, birthYear) {
    this.birthYear = birthYear;
    this.firstName = firstName;
  }
}

Your tasks: 
1. Re-create Challenge #1, but this time using an ES6 class (call it 'CarCl') 
2. Add a getter called 'speedUS' which returns the current speed in mi/h (divide 
by 1.6) 
3. Add a setter called 'speedUS' which sets the current speed in mi/h (but 
converts it to km/h before storing the value, by multiplying the input by 1.6) 
4. Create a new car and experiment with the 'accelerate' and 'brake' 
methods, and with the getter and setter. 
Test data: 
§ Data car 1: 'Ford' going at 120 km/h 
GOOD LUCK 


class CarCl {
  constructor(make, speed) {
    this.make = make;
    this.speed = speed;
  }

  accelerate() {
    this.speed += 10;
    console.log(`${this.make} drives now ${this.speed} km/h.`);
  }

  break() {
    this.speed -= 5;
    console.log(`${this.make} drives now ${this.speed} km/h.`);
  }

  get speedUS() {
    return this.speed / 1.6;
  }

  set speedUS(speed) {
    this.speed = speed * 1.6;
  }
}

const bmw = new CarCl('BMW', 120);
console.log(bmw.speedUS);
bmw.speedUS = 50;
console.log(bmw);


Your tasks: 
1. Use a constructor function to implement an Electric Car (called 'EV') as a child 
"class" of 'Car'. Besides a make and current speed, the 'EV' also has the 
current battery charge in % ('charge' property) 
2. Implement a 'chargeBattery' method which takes an argument 
'chargeTo' and sets the battery charge to 'chargeTo' 
3. Implement an 'accelerate' method that will increase the car's speed by 20, 
and decrease the charge by 1%. Then log a message like this: 'Tesla going at 140 
km/h, with a charge of 22%' 
4. Create an electric car object and experiment with calling 'accelerate', 
'brake' and 'chargeBattery' (charge to 90%). Notice what happens when 
you 'accelerate'! Hint: Review the definiton of polymorphism 
Test data: 
§ Data car 1: 'Tesla' going at 120 km/h, with a charge of 23% 
GOOD LUCK 

// Parent Class
const Car = function (make, speed) {
  this.speed = speed;
  this.make = make;
};

Car.prototype.accelerate = function () {
  this.speed += 10;
};

Car.prototype.break = function () {
  this.speed -= 5;
};

// Child Class
const EV = function (make, speed, charge) {
  Car.call(this, make, speed);
  this.charge = charge;
};

EV.prototype = Object.create(Car.prototype);

EV.prototype.chargeBattery = function (chargeTo) {
  this.charge = chargeTo;
};

EV.prototype.accelerate = function () {
  this.speed += 20;
  this.charge -= 1;
};

// Testing
const tesla = new EV('tesla', 120, 23);

tesla.chargeBattery(70);
tesla.accelerate();
tesla.break();

console.log(tesla);

//////////////////////////////////
// Classes syntax


// const tesla = new EV('tesla', 120, );

Your tasks:
1. Re-create Challenge #3, but this time using ES6 classes: create an 'EVCl'
child class of the 'CarCl' class
2. Make the 'charge' property private
3. Implement the ability to chain the 'accelerate' and 'chargeBattery'
methods of this class, and also update the 'brake' method in the 'CarCl'
class. Then experiment with chaining!
Test data:
§ Data car 1: 'Rivian' going at 120 km/h, with a charge of 23%
*/

class CarCl {
  hasWheels = true;
  #accessKey;

  constructor(make, speed, accessKey) {
    this.make = make;
    this.speed = speed;
    this.#accessKey = accessKey;
  }

  accelerate() {
    this.speed += 10;
    console.log(`You are going ${this.speed} km/h`);
    return this;
  }

  break() {
    this.speed -= 5;
    console.log(`You are going ${this.speed} km/h`);
    return this;
  }

  #accessValidated(accessKey) {
    return true;
  }

  open(accessKey) {
    if (this.#accessValidated) console.log('Car is open!');
    return this;
  }
}

const bmw = new CarCl('BMW', 120, 111);

class EVCl extends CarCl {
  #charge;

  constructor(make, speed, accessKey, charge) {
    super(make, speed, accessKey);
    this.#charge = charge;
  }

  charge(chargeTo) {
    this.#charge = chargeTo;
    console.log(`Charging to ${chargeTo}.`);

    return this;
  }

  getCharge() {
    return this.#charge;
  }

  accelerate() {
    this.speed += 10;
    this.#charge--;
    console.log(`You are going ${this.speed} km/h`);
    return this;
  }
}

const tesla = new EVCl('tesla', 120, 111, 23);

const charge = tesla
  .break()
  .open()
  .charge(20)
  .accelerate()
  .accelerate()
  .accelerate()
  .getCharge();
console.log(charge);
