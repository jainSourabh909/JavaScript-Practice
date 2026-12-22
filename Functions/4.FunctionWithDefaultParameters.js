/*
Default parameters provide default values when arguments are not passed.
node '.\Functions\4.FunctionWithDefaultParameters.js'
*/

function greet(name = "Guest") {
    console.log("Hello " + name);
}

greet("Sourabh");

greet();