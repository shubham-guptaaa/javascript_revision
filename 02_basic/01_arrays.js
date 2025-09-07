//Arrays

const myArr = [1,2,3,4]

const arr = ["Shubham", "Shuv", "Aadya", "Sahil", true]
const newArr = new Array(1,2,3,4,5)
console.log(myArr[0]);

//Method in arrays

myArr.push(6)
myArr.push(7)
console.log(myArr)
myArr.pop()
console.log(myArr)

console.log(myArr.includes(9));
console.log(myArr.indexOf(4));

const nArra = myArr.join()
console.log(nArra);
console.log(typeof nArra);



// slice , splice

console.log("Original Array ", myArr);

const myarr1 = myArr.slice(1,3)
console.log(myarr1)
console.log("After slice Array ", myArr);

// splice return the value of that portion but does'nt manipulate the whole array


// splice

console.log("Original Array ", myArr);

const myarr2 = myArr.splice(1,3)
console.log(myarr2)
console.log("After splice Array ", myArr);

// splice method return the value of that portion and manipulate the original array




