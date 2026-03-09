'use strict';

const btn = document.querySelector('.btn-country');
const countriesContainer = document.querySelector('.countries');
const imageContainer = document.querySelector('.images');

// NEW COUNTRIES API URL (use instead of the URL shown in videos):
// https://restcountries.com/v2/name/germany

// NEW REVERSE GEOCODING API URL (use instead of the URL shown in videos):
// https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}

// NEW SITE: https://countries-api-836d.onrender.com/countries/

///////////////////////////////////////
/*
// const getCountryData = function (country) {
//   const request = new XMLHttpRequest();
//   request.open('GET', `https://restcountries.com/v2/name/${country}`);
//   request.send();

//   request.addEventListener('load', function () {
//     const data = JSON.parse(this.responseText)[0];
//     console.log(data);

//     const html = `
//     <article class="country">
//         <img class="country__img" src="${data.flag}" />
//         <div class="country__data">
//         <h3 class="country__name">${data.nativeName}</h3>
//         <h4 class="country__region">${data.region}</h4>
//         <p class="country__row"><span>👫</span>${(
//           +data.population / 1000000
//         ).toFixed(1)} milion</p>
//         <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
//         <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
//         </div>
//     </article>
//   `;

//     countriesContainer.insertAdjacentHTML('beforeend', html);
//     countriesContainer.style.opacity = 1;
//   });
// };



const renderError = function (errMsg) {
  countriesContainer.insertAdjacentText('beforeend', `${errMsg}!`);
  countriesContainer.style.opacity = 1;
};

const getJSON = function (url, errMsg = 'Something went wrong') {
  return fetch(`${url}`).then(response => {
    if (!response.ok) throw new Error(`${errMsg}! Error ${response.status}`);
    return response.json();
  });
};

const getCountryData = function (country) {
  getJSON(
    `https://restcountries.com/v2/name/${country}`,
    'Country does not exist!'
  )
    .then(data => {
      renderCountry(data[0]);
      const neighbour = data[0]?.borders[0];

      return getJSON(
        `https://restcountries.com/v2/alpha/${neighbour}`,
        'No neighbour country exists!'
      );
    })
    .then(data => {
      renderCountry(data);
    })
    .catch(err => renderError(err))
    .finally(() => (countriesContainer.style.opacity = 1));
};

btn.addEventListener('click', function () {
  getCountryData('netherlands');
});


In this challenge you will build a function 'whereAmI' which renders a country
only based on GPS coordinates. For that, you will use a second API to geocode
coordinates. So in this challenge, you’ll use an API on your own for the first time 😁
Your tasks:
PART 1
1. Create a function 'whereAmI' which takes as inputs a latitude value ('lat')
and a longitude value ('lng') (these are GPS coordinates, examples are in test
data below).
2. Do “reverse geocoding” of the provided coordinates. Reverse geocoding means
to convert coordinates to a meaningful location, like a city and country name.
Use this API to do reverse geocoding: https://geocode.xyz/api. The AJAX call
will be done to a URL with this format:
https://geocode.xyz/52.508,13.381?geoit=json. Use the fetch API and
promises to get the data. Do not use the 'getJSON' function we created, that
is cheating 😉
3. Once you have the data, take a look at it in the console to see all the attributes
that you received about the provided location. Then, using this data, log a
message like this to the console: “You are in Berlin, Germany”
4. Chain a .catch method to the end of the promise chain and log errors to the
console
5. This API allows you to make only 3 requests per second. If you reload fast, you
will get this error with code 403. This is an error with the request. Remember,
fetch() does not reject the promise in this case. So create an error to reject
the promise yourself, with a meaningful error message

PART 2
6. Now it's time to use the received data to render a country. So take the relevant
attribute from the geocoding API result, and plug it into the countries API that
we have been using.
7. Render the country and catch any errors, just like we have done in the last
lecture (you can even copy this code, no need to type the same code)


const getJSON = function (url, errorMsg = 'Something went wrong!') {
  return fetch(`${url}`).then(response => {
    if (!response.ok) throw new Error(`${errorMsg} Error ${response.status}!`);
    return response.json();
  });
};

const renderMessage = function (msg) {
  countriesContainer.insertAdjacentText('beforeend', msg);
};
const renderCountry = function (data) {
  const html = `
    <article class="country">
        <img class="country__img" src="${data.flag}" />
        <div class="country__data">
        <h3 class="country__name">${data.nativeName}</h3>
        <h4 class="country__region">${data.region}</h4>
        <p class="country__row"><span>👫</span>${(
          +data.population / 1000000
        ).toFixed(1)} milion</p>
        <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
        <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
        </div>
        </article>
  `;
  countriesContainer.insertAdjacentHTML('beforeend', html);
  countriesContainer.style.opacity = 1;
};

const whereAmI = function (lat, lng) {
  // reverse geocoding
  // Fetch data
  getJSON(
    `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`,
    'Not suitable longitudes or latitudes!'
  )
  .then(data => {
      return getJSON(
        `https://restcountries.com/v2/name/${data.countryName}`,
        'Country does not exist!'
      );
    })
    .then(countryData => renderCountry(countryData[0]))
    .catch(err => renderMessage(err))
    .finally((countriesContainer.style.opacity = 1));
};

whereAmI(2.508, 13.381);
whereAmI(12.508, 13.381);

// */

// ///////////////////// BUILDING PROMISES

// const lotteryTicket = new Promise(function (res, rej) {
//   console.log('Lottery is drawing');

//   setTimeout(function () {
//     if (Math.random() <= 0.05) res('You win!');
//     else rej(new Error('You noob!'));
//   }, 2000);
// });

// // lotteryTicket.then(res => console.log(res)).catch(rej => console.error(rej));

// const wait = seconds => new Promise(res => setTimeout(res, seconds * 1000));

// const lotteryTicketPromisified = new Promise(function (res, rej) {
//   if (Math.random() <= 0.05) res('You win!');
//   else rej(new Error('You noob!'));
// });

// wait(2).lotteryTicketPromisified.then(res => console.log(res));

// Promise.resolve('abc').then(res => console.log(res));

//

/*
our tasks:
Tasks are not super-descriptive this time, so that you can figure out some stuff by
yourself. Pretend you're working on your own 😉
PART 1
1. Create a function 'createImage' which receives 'imgPath' as an input.
This function returns a promise which creates a new image (use
document.createElement('img')) and sets the .src attribute to the
provided image path
2. When the image is done loading, append it to the DOM element with the
'images' class, and resolve the promise. The fulfilled value should be the
image element itself. In case there is an error loading the image (listen for
the'error' event), reject the promise
3. If this part is too tricky for you, just watch the first part of the solution
PART 2
4. Consume the promise using .then and also add an error handler
5. After the image has loaded, pause execution for 2 seconds using the 'wait'
function we created earlier
6. After the 2 seconds have passed, hide the current image (set display CSS
property to 'none'), and load a second image (Hint: Use the image element
returned by the 'createImage' promise to hide the current image. You will
need a global variable for that 😉)
7. After the second image has loaded, pause execution for 2 seconds again
8. After the 2 seconds have passed, hide the current image
Test data: Images in the img folder. Test the error handler by passing a wrong
image path. Set the network speed to “Fast 3G” in the dev tools Network tab,
otherwise images load too fast
GOOD LUCK 😀

// Helper functions
const createImage = function (imgPath) {
  return new Promise(function (resolve, reject) {
    const img = document.createElement('img');
    img.src = imgPath;

    img.addEventListener('load', function () {
      imageContainer.append(img);
      resolve(img);
    });

    img.addEventListener('error', function () {
      reject(new Error('No Images were found'));
    });
  });
};

const deleteImage = function () {
  return new Promise(function (res) {
    imageContainer.innerHTML = '';
    return res();
  });
};

const wait = seconds => new Promise(res => setTimeout(res, seconds * 1000));

const imageLoop = function (i) {};

// for loop macht komische Sachen!
const imageDiashowWeird = function () {
  for (let i = 1; i < 10; i++) {
    createImage(`img/img-${i}.jpg`)
      .then(res => wait(2))
      .then(res => deleteImage())
      .then(res => (i = i % 3))
      .catch(err => console.error(err));
  }
};

//imageDiashowWeird();
let i = 1;
const imageDiashowAsynchronous = function (imgPath) {
  createImage(`img/img-${i}.jpg`)
    .then(res => wait(2))
    .then(res => deleteImage())
    .then(res => {
      i = ((i + 1) % 3) + 1;
      imageDiashowAsynchronous(i);
    })
    .catch(err => alert(err));
};

imageDiashowAsynchronous();
*/
const renderCountry = function (data) {
  const html = `
    <article class="country">
        <img class="country__img" src="${data.flag}" />
        <div class="country__data">
        <h3 class="country__name">${data.nativeName}</h3>
        <h4 class="country__region">${data.region}</h4>
        <p class="country__row"><span>👫</span>${(
          +data.population / 1000000
        ).toFixed(1)} milion</p>
        <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
        <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
        </div>
    </article>
  `;

  countriesContainer.insertAdjacentHTML('beforeend', html);
  countriesContainer.style.opacity = 1;
};

const whereAmI = async function (country) {
  try {
    const res = await fetch(`https://restcountries.com/v2/name/${country}`);
    if (!res.ok) throw new Error(`${res.name}. So not a country!`);
    const data = await res.json();
    renderCountry(data[0]);
  } catch (err) {
    alert(err.message);
  }
};

whereAmI('usdhfjsdbg');
