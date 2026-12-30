// Immediately Invoked Function Expressions (IIFE)

// function chai()  {
//     console.log(`DB CINNECTED`);   
// }
// chai() // ans => DB CINNECTED

(function chai()  {
    console.log(`DB CINNECTED`);   
}) ();       //ans => DB CINNECTED


( function aurchai () {             // named IIFE
    console.log(`DB CONNECTED TWO`);
    
} ) ();   // ans => DB CONNECTED TWO


(  () =>  {
    // unname IIFE
    console.log(`DB CONNECTED 3 `);
    
} ) ();   // ans => DB CONNECTED 3



( (name) => {
    console.log(`DB CONNECTED  ${name}`);
    
} ) ('patel');   // ans => DB CONNECTED  patel