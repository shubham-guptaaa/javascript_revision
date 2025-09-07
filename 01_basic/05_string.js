const name = "Shubham"
const repoCount = 35

//This method is not a good practice to concat the string
console.log(name+repoCount+ " Value")

// We use the newer Version of the concat

console.log(`My name is ${name} and my repo count is ${repoCount}`)


//New Method to declear the string

const gameName = new String("Free Fire")

console.log(gameName[0]);
// It is not a array. it is a method to declear the string
console.log(gameName.length);
console.log(gameName.toUpperCase())
console.log(gameName.charAt(2))

const anotherString = gameName
console.log(anotherString.substring(0,4));

console.log(anotherString.slice(-8,4)); // We can give neg value in slice method so it work from reverse order

const newStringOne = "    Shubham      "
console.log(newStringOne)
console.log(newStringOne.trim());


//Replace method

const url = "https://localhost/5630@20name"

const newUrl = url.replace('@20','-')
console.log(newUrl);

// split method
const str = "shubham-gupta-b.tech"
console.log(str.split('-'));
// It returns a array of string 
//output : - [ 'shubham', 'gupta', 'b.tech' ]






