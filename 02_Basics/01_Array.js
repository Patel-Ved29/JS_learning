// Array

const myArray = [0,1,2,3,4,5]
// console.log(myArray[0]);

const myHeors = ["shaktiman", "tom" , "patel"]
// console.log(myHeors[2]);


const myArr2 = new Array(1,2,3,4,5)
// console.log(myArr2[1]);

// Array methods

// myArr2.push(6)
// myArr2.push(7) // add element in array

// myArr2.pop() // remove element in array

// myArr2.unshift(9) // add element in start 

// myArr2.shift() // remove start

// console.log(myArr2.includes(9)); // false  Used to check if a specific element exists in an array. 

// console.log(myArr2.indexOf(1)); // The indexOf() method returns the position of the first occurrence of a value in a string.

const newArr = myArr2.join()

// console.log(myArr2);
// console.log( typeof newArr); // string

// slice , splice

// console.log("A " ,myArr2);

const myn1 = myArr2.slice(1 , 3 )
// console.log(myn1); // ans => [ 2, 3 ]

// console.log("B " ,myArr2);

const myn2 = myArr2.splice(1 , 3 )
// console.log("C " , myArr2); // ans => [ 1, 5 ]   and  original  = >   [ 1, 5 ]


// console.log(myn2); //  ans => [ 2, 3, 4 ]


const marvel_heros = ["thor" , "Ironman" , "spiderman"]
const dc_heros = ["superman" , "flash" , "batman"]

// marvel_heros.push(dc_heros)
// console.log(marvel_heros); //  [ 'thor', 'Ironman', 'spiderman', [ 'superman', 'flash', 'batman' ] ]
// console.log(marvel_heros[3][1]); // flash

// const allHeros = marvel_heros.concat(dc_heros)
// console.log(allHeros); // [ 'thor', 'Ironman', 'spiderman', 'superman', 'flash', 'batman' ]

const all_new_heros = [...marvel_heros,...dc_heros]
console.log(all_new_heros ); //[ 'thor', 'Ironman', 'spiderman', 'superman', 'flash', 'batman' ]

const another_array = [1,2,3,[4,5,6],7,[6,7,[4,5]]]
const real = another_array.flat(Infinity)
console.log(real); //[ 1, 2, 3, 4, 5, 6, 7, 6, 7, 4, 5]


console.log(Array.isArray("Rajkot")) // false

console.log(Array.from("Rajkot")) // [ 'R', 'a', 'j', 'k', 'o', 't' ]

console.log(Array.from({name : "Rajkot"})) // [] Empty Array

let score1 = 100
let score2 = 200
let score3 = 300 

console.log(Array.of(score1 , score2 , score3)); // [ 100, 200, 300 ]

