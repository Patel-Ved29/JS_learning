const myObject = {
    js : 'javascripe',
    cpp :'C++',
    rb: "ruby"
}
for (const key in myObject) {
  
    console.log(`${key} shortcut is for ${myObject[key]}`);
    
}


const programming = ["js" , "rb" , "py" , "java" , "cpp"]
for (const key in programming) {
    //console.log(key); // ans =>  0,1,2,3,4
    
    console.log(programming[key]);
}


// const map = new Map()
// map.set('IN' , "India")
// map.set('USA' , "United states of America")
// map.set('FR' , "France")

// for (const key in map) {
//     console.log(key);
// }