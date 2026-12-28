/*
console.log(2 > 1 ); // true
console.log(2 >= 1); // true
console.log(2 < 1); // false
console.log( 2 == 1); // false
console.log( 2 != 1); // true
*/


// console.log("2" > 1); // true
// console.log("02" > 1); //true

/*
console.log( null > 0); // false
console.log(null == 0); // false
console.log(null >= 0); // true

console.log(undefined == 0); // false
console.log(undefined > 0); // false
console.log(undefined < 0); // false
*/


// === checks both value and data type


// console.log("2" == 2); // true
// console.log("2" === 2); // false


/*
 # Primitive

  7 types : String , Number , Boolearn , null , nudefined , 
            Symbol , BigInt

    const score = 100  // Number
    const scoreValue = 100.3 // Number

    const isLoggedIn = false // Boolearn
    const outsideTemp = null // null
    let userEmail; // undefined

    const  id = Symblo('123')
    const anotherId = Symblo('123')
    console.log(id === anotherId) // ans => false

    const bigNumber = 78945612n // BigInt


 # Reference (Non Primitive )

 Array , Objects , Functions  
 
*/

const heros = ["shaktiman" ,"ninjahathidi" , "tom"]; // Array

console.log(typeof heros); // object

let myObj = {
    name: "rajkot",
    age:22,
}

console.log(typeof myObj); // object

const myFunction = function(){
    console.log("Hello world");
    
}

console.log(typeof myFunction); //  function


/* 
Type of val        Result

Undefined           "Undefined"
Null                "object"
Number              "number"
String              "string"
Object              "Function"
*/


// https://262.ecma-international.org/5.1/#sec-11.4.3
