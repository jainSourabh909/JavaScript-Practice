// node '.\Data Types\05Null.js'

let name = null;

console.log(name);        // null
console.log(typeof name); // object

let age = null;

console.log(age); // null

age = 28;

console.log(age); // 28

let person = {
    name: "Sourabh",
    address: null
};

console.log(person.address); // null


let value = null;

console.log(value === null); // true
console.log(value == null);  // true

let salary = null;

if (salary === null) {
    console.log("Salary is not available");
} else {
    console.log("Salary is available");
}