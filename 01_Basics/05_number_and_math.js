const score = 400
console.log(score); // 400


const balance = new Number(100)
console.log(balance); // [Number: 100]

console.log(balance.toString().length); // 3
console.log(balance.toFixed(3)); // 100.000

const otherNumber = 123.86995
console.log(otherNumber.toPrecision(3)); // 124
console.log(otherNumber.toPrecision(4)); // 123.9


const hundreds = 1000000
console.log(hundreds.toLocaleString());// 1,000,000
console.log(hundreds.toLocaleString('en-IN')); //  indian 10,00,000


// ++++++++++++++++++++ Maths ++++++++++++++++++++


// console.log(Math); // Object [Math] {}

// console.log(Math.abs(-4)); // ans => 4

// console.log(Math.round(4.35)); // ans => 4
// console.log(Math.round(4.6)); // ans => 5

// console.log(Math.ceil(4.2)); // ans => 5
// console.log(Math.floor(4.9)); // ans => 4

// console.log(Math.min(3,5,6,9,2,8,7)); // ans => 2
// console.log(Math.max(3,6,9,8,5)); // ans => 9

console.log(Math.random()); // ans =>  0 and 1 between
console.log((Math.random()*10) + 1);
console.log(Math.floor(Math.random()*10) + 1);

const min = 10 
const max = 20

console.log(Math.floor(Math.random() * (max - min + 1)) + min)







