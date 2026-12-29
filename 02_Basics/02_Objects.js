// singleton
// Object.create


// object literals

const mySym = Symbol("key1")

const JsUser = {
    name: "Rajkot",
    "full name": "Darshan University",
    [mySym]: "mykey1",
    age: 18,
    location: "Gujarat",
    email: "patel21@gmail.com",
    isLoggedIn: false,
    lastLoginDay : ["Monday" , "Saturday"]
}

console.log(JsUser.email);  // patel21@gmail.com  this is not write way to access
console.log(JsUser["email"]); // patel21@gmail.com
console.log(JsUser["full name"]); // Darshan University

console.log( typeof JsUser[mySym]); // mykey1  and type is string
console.log(typeof mySym); // symbol

JsUser.email = "collage123@google.com" // object ma kai change karva mate 

// Object.freeze(JsUser) // freezr use after no change in object

JsUser.email = "collage123@microsoft.com"
console.log(JsUser);

JsUser.greeting = function (){
    console.log("Hello JS user");   
}
 console.log(JsUser.greeting); // [Function (anonymous)]
console.log(JsUser.greeting()); // Hello JS user



JsUser.greetingTwo = function (){
    console.log(`Hello JS user , ${this.name}`);   
}
console.log(JsUser.greeting()); // Hello JS user
console.log(JsUser.greetingTwo()); // Hello JS user , Rajkot