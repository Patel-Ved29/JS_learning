const myNumber = [1,2,3,4,5,6,7,8,9,10]

//  const newNums= myNumber.map( (num) => num + 10)
//  console.log(newNums);

//  console.log(value);
 
// --- OR ---

//const newNums = [];

// myNumber.forEach((num) => {
//     newNums.push(num + 10);
// });

// console.log(newNums);

//---------------------------------------------------


//const newNum = myNumber
                        .map((num) => num*10)
                            .map((num)=> num + 1)
console.log(newNum);
ans :
[
  11, 21, 31, 41,  51,
  61, 71, 81, 91, 101
]

//---------------------------------------------------

const newNum = myNumber
                        .map((num) => num*10)
                            .map((num)=> num + 1)
                              .filter( (num)=> num >= 40)
console.log(newNum);

// ans:
// [
//   41, 51,  61, 71,
//   81, 91, 101
// ]