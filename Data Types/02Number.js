let age = 28;
let salary = 75000.50;
let price = 100;

let num = 123.4567;

console.log(num.toString());       // "123.4567"
console.log(num.toFixed(2));       // "123.46"
console.log(num.toPrecision(4));   // "123.5"
console.log(num.toExponential());  // "1.234567e+2"
console.log(num.toLocaleString("en-IN")); // "123.457"
console.log(num.valueOf());        // 123.4567

console.log(Number("100"));       // 100
console.log(parseInt("100.50"));  // 100
console.log(parseFloat("100.50"));// 100.5

console.log(Number.isInteger(10));       // true
console.log(Number.isNaN(NaN));          // true
console.log(Number.isFinite(100));       // true
console.log(Number.isSafeInteger(100));  // true