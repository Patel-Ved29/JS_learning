// Date

let myDate = new Date()
console.log(myDate.toString()); // Mon Dec 28 2026 20:40:15 GMT+0530 (India Standard Time)
console.log(myDate.toDateString()); // Mon Dec 28 2026
console.log(myDate.toLocaleDateString()); // 12/28/2026
console.log(myDate.toTimeString()); // 20:41:33 GMT+0530 (India Standard Time)
console.log(myDate.toLocaleTimeString()); // 8:42:25 PM

console.log(typeof myDate); // object

// let myCreatedDate = new Date(2026 , 0 , 25)
// console.log(myCreatedDate.toDateString()); // ans => Sun Jan 25 2026


// let myCreatedDate = new Date(2026 , 0 , 25 , 10 , 50 , 7)
// console.log(myCreatedDate.toLocaleString()); // ans => 1/25/2026, 10:50:07 AM


// let myCreatedDate = new Date("2026-01-14") // yy-mm-dd
// console.log(myCreatedDate.toLocaleString()); // 1/14/2026, 5:30:00 AM

let myCreatedDate = new Date("01-01-2026") // mm-dd-yy
console.log(myCreatedDate.toLocaleString()); // 1/1/2026, 12:00:00 AM

let myTimeStamp = Date.now()
console.log(myTimeStamp);
console.log(myCreatedDate.getTime());
console.log(Math.floor(Date.now()/1000)); // second in ans

let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth() + 1 ); // Month start  0 to  11 
console.log(newDate.getDay());

// newDate.toLocaleString('default' , {
//     weekday:"long",
// })
