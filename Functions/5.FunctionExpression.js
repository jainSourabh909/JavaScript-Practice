/*
node '.\Functions\5.FunctionExpression.js'
A function can be stored inside a variable.
Important: Function expressions are not usable before their initialization.
*/

const addition = function(a, b) {
    return a + b;
};

console.log(addition(10, 20));