/*
A callback function is a function passed as an argument to another function and executed inside that function.
node '.\Functions\8.CallBackFunction.js'
*/

function greet(name, callback) {
    console.log("Hello " + name);

    callback();
}

function message() {
    console.log("Welcome to JavaScript");
}

greet("Sourabh", message);

// 1. Callback without parameters
function example1() {
    function greet(callback) {
        console.log("Hello");
        callback();
    }

    greet(function() {
        console.log("Welcome Sourabh");
    });
}


// 2. Callback with parameters
function example2() {
    function addition(a, b, callback) {
        let result = a + b;
        callback(result);
    }

    addition(10, 20, function(result) {
        console.log("Addition:", result);
    });
}


// 3. Callback using Arrow Function
function example3() {
    function multiply(a, b, callback) {
        callback(a * b);
    }

    multiply(10, 5, result => {
        console.log("Multiplication:", result);
    });
}


// 4. Callback using Anonymous Function
function example4() {
    function calculate(a, b, callback) {
        callback(a, b);
    }

    calculate(20, 10, function(x, y) {
        console.log("Subtraction:", x - y);
    });
}


// 5. Callback with Return
function example5() {
    function calculate(a, b, callback) {
        return callback(a, b);
    }

    let result = calculate(10, 20, function(x, y) {
        return x + y;
    });

    console.log(result);
}


// Calling All Functions
example1();
example2();
example3();
example4();
example5();