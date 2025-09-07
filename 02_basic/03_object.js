// When object made from constructor then it is a singlton 
// When object made from litrals then we create multiple instance.

//object litrals


const mySym = Symbol("Key")

const jsUser = {
    name: "Shubham",
    age: "20",
    [mySym]: "key1",
    location: "Noida",
    email: "abc@google.com",
    isLoggedIn: false
}
console.log(jsUser.email);
console.log(jsUser["email"]);
console.log(typeof jsUser[mySym]);

//change

jsUser.email = "abc@gmail.com"
Object.freeze(jsUser)
jsUser.email = "shuv@gmail.com"
console.log(jsUser);



