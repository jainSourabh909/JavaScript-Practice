/*
A function defined inside another function is called a nested function.
node '.\Functions\10.NestedFunction.js'
*/

function outerFunction() {

    console.log("Outer Function");

    function innerFunction() {
        console.log("Inner Function");
    }

    innerFunction();
}

outerFunction();