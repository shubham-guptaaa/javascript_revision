let score = "33abc"
console.log(typeof score)

let valueInNumber = Number(score)
console.log(typeof valueInNumber)

console.log(valueInNumber) // output 33 for score = "33"

console.log(valueInNumber) // output NaN(Not a Number) for score = "33abc"

// Notes
// "33" => 33
// "33abc" => NaN
// true => 1 , false => 0

// Some other conversion on boolean

let isCheck = 1

let booleanIsCheck = Boolean(isCheck)
console.log(booleanIsCheck)

/*
1 => true , 0 => false
"" => false
"shubha" => true
*/