//Memeory Management in js

// Stack(Premitive data type)
// Heap(Non- premative data type)
 

let name = "Shubham"

let anotherName = name
console.log(anotherName)

// It create a copy 
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

//Non-premative


let userOne = {
    email: "shubham@google.com",
    upi: "abc@ybl"
}

let userTwo = userOne
userTwo.email = "abc@google.com"
console.log(userOne.email)
console.log(userTwo.email)

// It indicate the refrence
