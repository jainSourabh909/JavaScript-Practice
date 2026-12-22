/*
The return statement sends a value back from a function.
node '.\Functions\3.FunctionWithReturn.js'     
*/

function addition(a, b) {
    return a + b;
}

let result1 = addition(10, 20);

console.log(result1);

function test1() {
    console.log(101 + 20);
}

function test2() {
    return 100 + 20;
}

test1();

let result = test2();

console.log(result);