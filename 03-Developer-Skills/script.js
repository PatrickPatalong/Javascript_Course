// Remember, we're gonna use strict mode in all scripts now!
"use strict";

/*
const measureKelvin = function () {
  const measurement = {
    type: "temp",
    unit: "celsius",
    value: Number(prompt("Degrees celsius:")),
  };

  //   console.log(measurement);
  // B) FIND
  //   console.table(measurement);

  //   console.log(measurement.value);
  //   console.warn(measurement.value);
  //   console.error(measurement.value);
  //   debugger;
  const kelvin = measurement.value + 273;
  return kelvin;
};

// A) IDENTIFY
console.log(measureKelvin());
*/

const printForecast = function (arr) {
  let string = "";
  const arrlength = arr.length;
  for (let i = 0; i < arrlength; i++) {
    string += `... ${arr.shift()}°C in ${i + 1} days`;
  }
  return string;
};

const test = [17, 25, -5, 0, 4];
console.log(printForecast(test));
