// const tinderUser = new Object()

const tinderUser = {}

 tinderUser.id = "123abc"
 tinderUser.name ="same"
 tinderUser.isLoggedIn = false

//console.log(tinderUser); // { id: '123abc', name: 'same', isLoggedIn: false }


const  regularUSer = {
    email: "same@gmail.com",
    fullname: {
        userFullname:{
            firstname:"Darshan",
            lastname: "University"
        }
    }
}

// console.log(regularUSer.fullname); // { userFullname: { firstname: 'Darshan', lastname: 'University' } }
// console.log(regularUSer.fullname.userFullname.firstname); // Darshan

const obj1 = { 1:"a" , 2:"b"}
const obj2 = { 3:"c" , 4:"d"}

/*
 const obj3 = {obj1 , obj2}
console.log(obj3); // { obj1: { '1': 'a', '2': 'b' }, obj2: { '3': 'c', '4': 'd' } }
*/

//or

const obj3 = Object.assign(obj1 , obj2)
console.log(obj3); // { '1': 'a', '2': 'b', '3': 'c', '4': 'd' }

// or

const obj4 = Object.assign({},obj1 , obj2)
console.log(obj4); // { '1': 'a', '2': 'b', '3': 'c', '4': 'd' }

//or

const obj5 ={...obj1 , ...obj2}
console.log(obj5); // { '1': 'a', '2': 'b', '3': 'c', '4': 'd' }


const users =[
    {
        id: 1,
        email: "q@gmail.com"
    },
     {
        id: 2,
        email: "p@gmail.com"
    },
     {
        id: 3,
        email: "w@gmail.com"
    },
]

console.log(users[0].email); // q@gmail.com
console.log(users[1].email); // p@gmail.com

console.log(tinderUser); // { id: '123abc', name: 'same', isLoggedIn: false }

console.log(Object.keys(tinderUser)); // [ 'id', 'name', 'isLoggedIn' ]  and data type is Array
console.log(Object.values(tinderUser)); // [ '123abc', 'same', false ]
console.log(Object.entries(tinderUser)); // [ [ 'id', '123abc' ], [ 'name', 'same' ], [ 'isLoggedIn', false ] ]

console.log(tinderUser.hasOwnProperty('isLoggedIn')); // true
console.log(tinderUser.hasOwnProperty('isLogged')); // false


const course ={
    coursename: "js in hindi",
    price:"999",
    courseInstructor: "hitesh"
}

// console.log(course.courseInstructor)

// const {courseInstructor} = course
// console.log(courseInstructor);  // ans => hitesh

const {courseInstructor : instructor} = course
console.log(instructor); // ans => hitesh

// const navbar = ({company}) => {
// }
// navbar(company = "Rajkot") // 

// JSON
// {
//     "name": "Rajkot",
//     "coursename" : "js in hindi",
//     "price": "free"
// }

 [
    {},
    {},
    {}
 ]