// for of

const arr = [1,2,3,4,5]

for (const num of arr) {
    console.log(num);
    
}

const greetings = "Hello world!"
for (const greet of greetings) {
    console.log(`Each char is ${greet}`);
    
}

//---------------------------------------------------

// Maps

const map = new Map()
map.set('IN' , "India")
map.set('USA' , "United states of America")
map.set('FR' , "France")

console.log(map);
// ANS : 
// Map(3) {
//   'IN' => 'India',
//   'USA' => 'United states of America',
//   'FR' => 'France'
// }

for (const key of map) {
    console.log(key);
}
// ans => [ 'IN', 'India' ]
// [ 'USA', 'United states of America' ]
// [ 'FR', 'France' ]

//---------------------------------------------------

for (const [key, value] of map) {
    console.log(key , ':- , value');
}
// ans => IN :- , value
// USA :- , value
// FR :- , value
  

/*  object is not iterable to this types
const myObject = {
    game1 : 'NFS',
    game2 : 'Spaiderman'
}

for (const [key, value] of myObject) {
    console.log(key , ':- , value');
}
*/

