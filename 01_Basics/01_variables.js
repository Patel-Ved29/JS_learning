const accountId = 144553
let accountEmail = "patel3566@gmail.com"
var accountPassword = "8526"
accountCity ="jaipur" 
let accountState; // -> undefined 

// accountId = 2; // not allowed   to const replaced

accountEmail = "vp@gmail.com"
accountPassword = "212121"
accountCity ="Bengaluru"

// console.log(accountEmail);
// console.log(accountPassower);
// console.log(accountId);

/*
console.table ma  table format ma ans ave chhe and Suggestion
console.lod ma accountId , accountEmail manuali lakhavu pade chhe 
*/

console.table([accountEmail,accountId,accountPassword,accountCity,accountState])

/*
prefer not to use var
bacause of issue in block scope and functional scope
*/