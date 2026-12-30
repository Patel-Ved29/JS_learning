 function myname (){
    console.log("R");
    console.log("A");
    console.log("J");
    console.log("K");
    console.log("O");
    console.log("T");
 }

//  myname()  //  ans => R A J K O T

function addTwoNumber(number1 , number2){
    console.log(number1 + number2);
}

//const result = addTwoNumber(3,5) // ans => 8

//console.log(result); // undefined


// addTwoNumber(3 , 4) // ans => 7
// addTwoNumber(3 , "4") // ans => 34
// addTwoNumber(3 , "a") // ans => 3a
// addTwoNumber(3 , null) // ans => 3
// addTwoNumber("3" , null) // ans => 3null


function addNumber(num1 , num2){
    // let result = num1 + num2
    //   console.log("Rajkot");
    //   return  result
    // or
    return num1 + num2      
}

const result = addNumber(3,5) // ans => 8
// console.log(result);

//---------------------------------------------------

function loginUserMessage(username){
    if (!username) {
        console.log("Please enter a username");
        return
    }
    return`${username} just logged in`
}

// const  a =loginUserMessage("University")
// console.log(a);  OR
//console.log(loginUserMessage("University")); // University just logged in
//console.log(loginUserMessage()); // undefined just logged in

//---------------------------------------------------

function calculateCartPrice(...num1){
    return num1
}

console.log(calculateCartPrice(200 , 400 , 500)); // [ 200, 400, 500 ]

//---------------------------------------------------

const user = {
    username :  "Rajkot",
    price: 199
}

function handleObject(anyobject){
    console.log(`username is ${anyobject.username} and price is ${anyobject.price}`);
   
}

// handleObject(user) // username is Rajkot and price is 199

handleObject({
    username: "sam",
    price  :399
})

//---------------------------------------------------

const myNewArrsy = [200,100,500,800]

function retirnSecondValue(getArray){
    return getArray[1]
}
console.log(retirnSecondValue(myNewArrsy)); //  ans => 100

console.log(retirnSecondValue([200,100,500,800])); // ans => 100                                                 
