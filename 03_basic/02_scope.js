const { Children } = require("react");

let a = 300
let b = 600
{
  let a = 10;
  const b = 20;
//   var c = 30;
}

console.log(a);
console.log(b);
// console.log(c); 


//It is a concept of clouser
// Means : - Children access the property of parent but parent doesn't access the property of childern
function one(){
    const username = "Shubham"

    function two(){
        const website = "youtube"
        console.log(username);
    }
    // console.log(website); Here Parent access the property of children 
    
    two()
}
one()

function addOne(num){
    return num+1
}

addOne(1)

const result = function addTwo(num){
    return num+2
}

addTwo(3)