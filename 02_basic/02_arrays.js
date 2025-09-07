const marvel_heros = ["Ironman", "Thor", "Spider man"]

const dc_heros = ["batman", "superman", "flash"]

// marvel_heros.push(dc_heros) // this method treate the dc_heros as a single value
// console.log(marvel_heros);
// console.log(marvel_heros[3]);
// console.log(marvel_heros[3][2]);



const allHeros = marvel_heros.concat(dc_heros);
console.log(allHeros);

// spread method

const all_heros = [...marvel_heros, ...dc_heros]
console.log(all_heros)

// New Type of Arrays

const new_type_array = [1,2,3,4, [5,6,7], [8,9,[10,11]]]

const modified_new_arrays = new_type_array.flat(Infinity)
console.log(modified_new_arrays);

//Important case of arrays

console.log(Array.isArray("Shubham"));
// false
console.log(Array.from("Shubham"));
/*[
  'S', 'h', 'u',
  'b', 'h', 'a',
  'm'
]*/
console.log(Array.from({name:"Shubham"}));
// []    
// We have to define in this formate from which type we build arrays either its key or value 


let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1,score2,score3));
// [ 100, 200, 300 ]


