/*
 node .\Loops\04ForOfLoop.js
*/
// 1. String Iteration
function iterateString() {
    let name = "Sourabh";

    for (let char of name) {
        console.log(char);
    }
}


// 2. Number Iteration
function iterateNumber() {
    let num = 10;

    for (let i of Array.from({ length: num }, (_, index) => index + 1)) {
        console.log(i);
    }
}


// 3. Array Iteration
function iterateArray() {
    let numbers = [10, 20, 30, 40, 50];

    for (let num of numbers) {
        console.log(num);
    }
}


// 4. Object Iteration
function iterateObject() {
    let student = {
        name: "Sourabh",
        age: 25,
        city: "Mumbai"
    };

    for (let [key, value] of Object.entries(student)) {
        console.log(key, ":", value);
    }
}


// 5. Set Iteration
function iterateSet() {
    let numbers = new Set([10, 20, 30, 40, 20]);

    for (let num of numbers) {
        console.log(num);
    }
}


// 6. Map Iteration
function iterateMap() {
    let student = new Map([
        ["name", "Sourabh"],
        ["age", 25],
        ["city", "Mumbai"]
    ]);

    for (let [key, value] of student) {
        console.log(key, ":", value);
    }
}


// 7. Nested Array Iteration
function iterateNestedArray() {
    let numbers = [
        [10, 20],
        [30, 40],
        [50, 60]
    ];

    for (let row of numbers) {
        for (let num of row) {
            console.log(num);
        }
    }
}


// Calling All Functions

console.log("----- STRING -----");
iterateString();

console.log("----- NUMBER -----");
iterateNumber();

console.log("----- ARRAY -----");
iterateArray();

console.log("----- OBJECT -----");
iterateObject();

console.log("----- SET -----");
iterateSet();

console.log("----- MAP -----");
iterateMap();

console.log("----- NESTED ARRAY -----");
iterateNestedArray();
