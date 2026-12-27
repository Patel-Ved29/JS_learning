//"use strict"; // terat all js code as newer version

// alert(3+3) // we are using nodejs , not browser

/*
number => 2 to poewr 53
bigint
string =>""
boolean => true/false
null => standalone value
undefined =>  value is not assign
symbol =>unique
*/

// object
 
/*
console.log(typeof "rajkot"); // ans => string
console.log(typeof null); // ans => object
console.log(typeof undefined); // ans => undefined
*/


let score = "33abc"
console.log(typeof score); // ans => string
console.log(typeof (score)); // ans => string

let valueInNumber = Number(score)
console.log(typeof valueInNumber); // ans => number
console.log(valueInNumber); // ans => NaN

// null
let a = null
console.log(typeof a); // ans => object
console.log(typeof (a)); // ans => object

let b = Number(a)
console.log(typeof b); // ans => number
console.log(b); // ans => 0


// undefined
let x = undefined
console.log(typeof x); // ans => undefined
console.log(typeof (x)); // ans => undefined

let y = Number(x)
console.log(typeof y); // ans => undefined
console.log(y); // ans => NaN

// boolean
let q = true
console.log(typeof q); // ans => boolean
console.log(typeof (q)); // ans => boolean

let w = Number(q)
console.log(typeof w); // ans => boolean
console.log(w); // ans => 1

//string
let p = "Rajkot"
console.log(typeof p); // ans => string
console.log(typeof (p)); // ans => string

let o = Number(p)
console.log(typeof o); // ans => number
console.log(o); // ans => NaN

// "33" => 33
// "33abc" => NaN
// true => 1 ; flase => 0


let isLoggedIN = 1

let booleanIsLoggedIn = Boolean(isLoggedIN)
console.log(booleanIsLoggedIn); // ans => true


// empty string 
let isLogged = "" 

let booleanIsLogged = Boolean(isLogged)
console.log(booleanIsLogged); // ans => false

// string in give space/any value so ans is true


let someNumber = 33

let stringNumber = String(someNumber)
console.log(stringNumber); // ans =>33
console.log(typeof stringNumber); // ans => string

// ********************* Operations *********************

let value = 3
let negValue = -value
console.log(negValue); // ans = -3

/*
console.log(2+2); // ans => 4
console.log(2-2); // ans => 0
console.log(2*2); // ans => 4
console.log(2/2); // ans => 1
console.log(2**3); // ans => 8 (power)
console.log(2%2); // ans => 0
*/


let str1 = "hello"
let str2 = " rajkot"
let str3 = str1 + str2 ;
console.log(str3); // ans => hello rajkot

/*
console.log("1" + 2); // ans => 12
console.log(1 + "2"); // ans => 12
console.log("1" + "2"); // ans => 12
console.log("1" + 2 + 2); // ans => 122
console.log(1 + 3 + "2"); // ans =>  42
console.log(1 + "2" + 3); // ans => 123
*/

/*
console.log(true); // ans => true
console.log(+true); // ans => 1
//console.log(true+); // ans => error
console.log(+""); // ans => 0
console.log(+" "); // ans => 0
console.log(+"rajkot"); // ans => NaN
*/

let num1, num2 , num3

num1 = num2 = num3 = 2 + 2

let gameCounter = 100
gameCounter++;
console.log(gameCounter); // ans => 101

let game = 100
++game;
console.log(game); // ans => 101
















