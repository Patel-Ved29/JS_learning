const user = {
    username: "patel",
    price: 999,

    welcomeMessage: function(){
        console.log(`${this.username} , welcome to website`);
        // console.log(this);
        
    }
    
}

// user.welcomeMessage() // patel , welcome to website

// user.username = "sam"
// user.welcomeMessage() // sam , welcome to website

// console.log(this); //   {}

// N ormal function in use this key word but arrow function in not used this key word

// function chai(){
//     let username = "patel"
//     console.log(this.username); // undefined
// }
// chai()


const chai = () => {
    let username = "patel"
    console.log(this); // {}
    console.log(this.username); // undefined
 
}
chai()

// const addTwo = (num1 , num2) => {
//     return num1 + num2 
// }


// const addTwo = (num1 , num2) => (num1 + num2) //  single line code in not use return key word only ()
console.log((addTwo(3,4))); // ans => 7


// object return
const addTwo = (num1 , num2) => ({username:"patel"}) //  ans => { username: 'patel' }

// const myArray = [2,5,6,9,8]
// myArray.forEach(() =>{})