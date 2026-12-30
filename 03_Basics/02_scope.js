let a = 120
const b= 963
var c = 300

if (true) {
    let  a = 10 
    const b = 20 
    var c = 30
    // console.log("INNER: " , a); // ans => 10
    // console.log("INNER: " , b); // ans => 30
    // console.log("INNER: ",c); // ans => 30
}

// let and const both are blocked scope

//  console.log(a); // ans  => 120
//  console.log(b); // ans  => 963
//  console.log(c); // ans  => 30

//---------------------------------------------------

function one(){
    const username = "Patel"

    function two(){
        const website = "youtube"
        // console.log(username);
        }
        // console.log(website);
        
        two()
}

one()

//---------------------------------------------------

if(true) {
    const username = "patel"
    if(username === "patel"){
        const website = " youtub"
        // console.log(username + website);
        
    }

    // console.log(websitr);
    
}
// console.log(username);

//---------------------------------------------------

console.log(addone(5));
function addone(num){
    return num + 1
}


console.log(addTwo(5)); // ReferenceError: num is not defined
const addTwo = function(num){
    return num + 2
} 
// this function in value hold by addTwo