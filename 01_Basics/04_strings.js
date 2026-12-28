 const name = "Rajkot"
 const repoCount = 50

//  console.log(name + repoCount + " Value");
 
console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);
// This is called string interpolation

const gameName  =  new String('Rajkot')
console.log(gameName); // ans => [String: 'Rajkot']

console.log(gameName[0]); // ans => R
console.log(gameName.__proto__);

console.log(gameName.length); // ans => 6
console.log(gameName.toUpperCase()); // ans => RAJKOT
console.log(gameName.charAt(3)); //  ans => k  charAt index par no char retuen kare chhe
console.log(gameName.indexOf('t')); // ans => 5 indexOf give  to index position

console.log(gameName.substring(3,5)); // ans => ko  3index thi chalu thai and 4 or (n-1)index sudhi print kare 
 
const newString = gameName.substring(0,4)
console.log(newString); // ans => Rajk

const anotherString = gameName.slice(0,3)
console.log(anotherString); // ans => Raj

const newStringOne = "   Darshan   ";
console.log(newStringOne.trim()); // trim is use to remove extra space
console.log(newStringOne.trimEnd()); // trimEnd starting space remove thase nahi pan endind thase
console.log(newStringOne.trimStart()); // trimStart ma starting space remove thase pan ending nahi thay


const url = "https://Rajkot.com/rajkot%20darshan"

console.log(url.replace('%20' , '-'));// ans => https://Rajkot.com/rajkot-darshan
console.log(url.replace('Rajkot.com', 'University.ac')) // ans => https://University.ac/rajkot%20darshan

console.log(url.includes('Rajkot')); // ans =. true
console.log(url.includes('qwee')); // ans => false

const more = new String ('patel-darshan-university') ;
console.log(more.split('-')); // [ 'patel', 'darshan', 'university' ] 


const many =  "Rajkot-darshan"

// at()
console.log(many.at(9));  // ans => r 
console.log(many.at(-3)); // ans  => h
 /*
the  method retrieves a single
character at a specified index, with built-in support 
for negative indexing to count backward from the end of a string.
*/


// big()

console.log(many.big()); // <big>Rajkot-darshan</big>

// blink()
 console.log(many.blink()); // <blink>Rajkot-darshan</blink>

 //bold()
 console.log(many.bold()); // <b>Rajkot-darshan</b>

 //charAt()
 console.log(many.charAt(5));// ans => t  returns the character at a specified index
 
//charCodeAt
console.log(many.charCodeAt(5)); // ans => 116
/*
returns a number between 0 and 65535 representing the UTF-16 code
unit of the character at a given index in a string.
*/


//codePointAt()
console.log(many.codePointAt(2)); // ans => 106
/*
returns the numeric Unicode code point value of the
character at a given zero-based index in a string.
*/


//concat()
const f ="Hello"
const s = "World"

console.log(f + s); // HelloWorld

//endsWith
console.log(many.endsWith("Rajkot")); // false
console.log(many.endsWith("Rajkot", 6)); // true
console.log(many.endsWith("darshan")); // true
/*
 checks if a string ends with the characters of a specified substring,
  returning true or false.
*/


//fixed
console.log(many.fixed());// <tt>Rajkot-darshan</tt>
/*
 is a deprecated string method that wraps a string inside 
 obsolete <tt> (teletype) HTML tags to display it in a fixed-width (monospace) font.
*/

//fontcolor
console.log(many.fontcolor("red"));// <font color="red">Rajkot-darshan</font>


//fontsize
console.log(many.fontsize(5));// <font size="5">Rajkot-darshan</font>

//includes
//string.includes(searchString, position)
console.log(many.includes("rajkot")); // false
console.log(many.includes("Rajkot ")); // true
console.log(many.includes("Rajkot , 2")); // false 2 is position

//indexOf
//string.indexOf(searchValue, fromIndex)
console.log(many.indexOf("j")); // 2


//isWellFormed()
const validString = "Hello ";
const brokenString = "Hello \uD800";

console.log(validString.isWellFormed());  // true
console.log(brokenString.isWellFormed()); // false


//slice()
//string.slice(indexStart, indexEnd)
/*
 the slice() method extracts a section of a string and 
 returns it as a new string, without modifying the original string.
*/
console.log(many.slice(0,3)); // Raj


//split
//string.split(separator, limit)
/*
the split() method divides a string into an array of substrings based on a
 specified separator without changing the original string.
*/
console.log(many.split("o" , 2));// [ 'Rajk', 't-darshan' ]
