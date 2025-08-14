const petJudger = (petBreed, petName) => {
  if (petBreed === undefined || petName === undefined) {
    console.log("Please provide a valid pet");
  } else if (petBreed === "dog") {
    console.log(`I love dogs! ${petName} is so cute!`);
  } else if (petBreed === "cat") {
    console.log(`I love cats! ${petName} is so cute!`);
  } else if (petBreed === "turtle") {
    console.log(`Who doesn't love a good turtle? ${petName} is the tops.`);
  } else if (petBreed === "snake") {
    console.log(`Not a fan, please take ${petName} and leave.`);
  } else {
    console.log(`What an...interesting pet.`);
  }
};

const loopFromOneUpToAnother = (firstNum, secondNum) => {
  for (let i = firstNum; i < secondNum; i++) {
    console.log(i);
  }
  if (firstNum >= secondNum) {
    return "";
  }
};

const shoutEveryLetterForLoop = (str) => {
  for (let i = 0; i < str.length; i++) {
    console.log(str[i].toUpperCase() + "!");
  }
};

const shoutArrayMethod = (str) => {
  [...str].map((letter) => {
    console.log(letter.toUpperCase() + "!");
  });
};

const generateMultiplesOf5ToNum = (num) => {
  let arr = [];
  for (let i = 5; i <= num; i += 5) {
    arr.push(i);
  }
  return arr;
};

const isLongArray = (arr) => {
  if (arr.length > 10) {
    return true;
  } else {
    return false;
  }
};

const appendOrPrepend = (arr, value, addToFront) => {
  if (addToFront) {
    arr.unshift(value);
  } else {
    arr.push(value);
  }
  return arr;
};

const replaceMiddleValue = (arr, value) => {
  const middleIndex = Math.floor(arr.length / 2);
  arr.splice(middleIndex, 1, value);
  return arr;
};

const getAllXCoordinates = (arrOfCoords) => {
  let xCoords = [];
  for (let i = 0; i < arrOfCoords.length; i++) {
    if (Array.isArray(arrOfCoords[i])) {
      xCoords.push(arrOfCoords[i][0]);
    } else {
      xCoords.push(arrOfCoords[i].x);
    }
  }
  return xCoords;
};

const carMaker = (model, maker, year, owners) => {
  car = {
    model: model,
    maker: maker,
    year: year,
    owners: [owners],
    needsOilChange: false,
  };
  return car;
};

const getFavoriteChildName = (parent) => {
  if (parent.children.length === 0) {
    return null;
  } else {
    return parent.children[0].name;
  }
};

const getPessimisticTotal = (nums) => {
  if (nums.length === 0) {
    return 0;
  } else {
    const total = nums.reduce((total, num) => total + num, 0);
    return Math.floor(total);
  }
};

const getNamesOfGreedyGnomes = (gnomes) => {
  if (gnomes.length === 0) {
    return [];
  } else {
    return gnomes
      .filter((gnomes) => gnomes.stolenDecorations.length > 1)
      .map((gnome) => gnome.name);
  }
};

const obliterate = (obj) => {
  for (let prop in obj) {
    delete obj[prop];
  }
  obj.wasObliterated = true;
  return obj;
};

// Do this only after all else
const getAllNumbersFromString = () => {};

module.exports = {
  petJudger,
  loopFromOneUpToAnother,
  shoutEveryLetterForLoop,
  shoutArrayMethod,
  generateMultiplesOf5ToNum,
  isLongArray,
  appendOrPrepend,
  replaceMiddleValue,
  getAllXCoordinates,
  carMaker,
  getFavoriteChildName,
  getPessimisticTotal,
  getNamesOfGreedyGnomes,
  getAllNumbersFromString,
  obliterate,
};
