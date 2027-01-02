const coding = ["js" , "ruby" , "java" , "python" , "cpp"]

// coding.forEach(function (item) {
//     console.log(item);
    
// })
// --- OR ---
coding.forEach((item) => {
    //console.log(item);
    
})
// --- OR ---
function printMe(item){
    //console.log(item);
}


coding.forEach(printMe)
coding.forEach( (item , index , arr) => {
    //console.log(item , index , arr);
})
 // ANS : 
// js 0 [ 'js', 'ruby', 'java', 'python', 'cpp' ]
// ruby 1 [ 'js', 'ruby', 'java', 'python', 'cpp' ]
// java 2 [ 'js', 'ruby', 'java', 'python', 'cpp' ]
// python 3 [ 'js', 'ruby', 'java', 'python', 'cpp' ]
// cpp 4 [ 'js', 'ruby', 'java', 'python', 'cpp' ]


                                                         
const myCoding = [
    {
        languageName : "javascript",
        languagFileeName : "js"
    },
    {
        languageName : "java",
        languagFileeName : "java"
    },
    {
        languageName : "python",
        languagFileeName : "py"
    }

]

myCoding.forEach( (item ) => {
    console.log(item.languageName);
    //console.log(item.languagFileeName);
    
    
})