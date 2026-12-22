//node '.\Data Types\03Boolean.js'
let isWorking = true;
let isMarried = false;

console.log(isWorking);  // true
console.log(isMarried);  // false

console.log(typeof isWorking); // boolean

console.log(Boolean(10));       // true
console.log(Boolean(0));        // false
console.log(Boolean("Hello"));  // true
console.log(Boolean(""));       // false
console.log(Boolean(null));     // false
console.log(Boolean(undefined));// false
console.log(Boolean({}));       // true
console.log(Boolean([]));       // true