let myDate = new Date()
console.log(myDate);

console.log(myDate.toString());
// Fri Sep 05 2025 14:15:19 GMT+0530 (India Standard Time)
console.log(myDate.toDateString());
// Fri Sep 05 2025
console.log(myDate.toISOString());
// 2025-09-05T08:45:19.214Z
console.log(myDate.toUTCString());
// Fri, 05 Sep 2025 08:45:19 GMT
console.log(myDate.toLocaleDateString());
// 5/9/2025

// Custome Date

let myCustomeDate = new Date(2025,8,6)
console.log(myCustomeDate.toUTCString());


//This toLocalDateString is a object
console.log(myDate.toLocaleDateString('default', { 
  day: "2-digit", 
  month: "long", 
  year: "numeric" 
}));





