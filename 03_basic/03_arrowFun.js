// this keyword  =  current context

const user = {
    username: "Shubham",
    id: 999,

    welcomeMessage: function (){
        console.log(` Welcome ${this.username} with your id ${this.id}`);
        console.log(this);
        
        
    }
}

user.welcomeMessage()
// Welcome Shubham with your id 999

// Current Context

// {
//   username: 'Shubham',
//   id: 999,
//   welcomeMessage: [Function: welcomeMessage]
// }


user.username = "Aadya"
user.id = "0001"

user.welcomeMessage()
// Welcome Aadya with your id 0001

// Current Context
// {
//   username: 'Aadya',
//   id: '0001',
//   welcomeMessage: [Function: welcomeMessage]
// }

console.log(this);
// {}

//In Node env it give Empty object {}, but in browser env it give window object

function chai(){
    console.log(this);
    
}
chai()
/*
<ref *1> Object [global] {
  global: [Circular *1],
  clearImmediate: [Function: clearImmediate],
  setImmediate: [Function: setImmediate] {
    [Symbol(nodejs.util.promisify.custom)]: [Getter]
  },
  clearInterval: [Function: clearInterval],
  clearTimeout: [Function: clearTimeout],
  setInterval: [Function: setInterval],
  setTimeout: [Function: setTimeout] {
    [Symbol(nodejs.util.promisify.custom)]: [Getter]
  },
  queueMicrotask: [Function: queueMicrotask],
  structuredClone: [Function: structuredClone],
  atob: [Function: atob],
  btoa: [Function: btoa],
  performance: [Getter/Setter],
  fetch: [Function: fetch],
  navigator: [Getter],
  crypto: [Getter]
} */


// +++++++++++++++++++++++++++++++++++++++ Arrow Function ++++++++++++++++++++++++++++++++

const fun = () => {
  const username = "Shubham"
  console.log(this);
}

fun()
// {}


// Syntax of arrowFunction 
// () => {} 

const addTwo = (num1, num2) => {
    return num1 + num2
}
console.log(addTwo(8,9)); // 17

const addNum = (num1, num2) => num1 + num2 
// If we have one line of code then we use this 
const addFun = (num1, num2) => (num1+num2)
// If we have one line of code then we use this 
