function add(a,b){ // this a and b are parameters
    return a+b
}
let a = add(2,5) // this 2 and 5 are argument
console.log(a);

function isLogin(username){
    if(!username){
        console.log("Please enter username");
        return
    }
    return `${username} is login`
}

console.log(isLogin("Shubham"))
console.log(isLogin());


function calculateCardPrice(price){
    return price
}

console.log(calculateCardPrice(100,200,300));

//If we use rest / spread property ...
function calculateCardPrice(...price){
    return price
}

console.log(calculateCardPrice(100,200,300));


const obj = {
    username: "Shubham",
    id: 4
}

function methodObject(anyObj){
    return `My name is ${anyObj.username} and my id is ${anyObj.id}`
}
console.log(methodObject(obj))