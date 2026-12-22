/*
 node .\Loops\06ForEachLoop.js
*/
// 1. String Iteration
function iterateString() {
    let name = "Sourabh";

    [...name].forEach((char, index) => {
        console.log(index, ":", char);
    });
}


// 2. Number Iteration
function iterateNumber() {
    let num = 10;

    Array.from({ length: num }, (_, index) => index + 1)
        .forEach((value) => {
            console.log(value);
        });
}


// 3. Array Iteration
function iterateArray() {
    let numbers = [10, 20, 30, 40, 50];

    numbers.forEach((value, index) => {
        console.log(index, ":", value);
    });
}


// 4. Object Iteration
function iterateObject() {
    let student = {
        name: "Sourabh",
        age: 25,
        city: "Mumbai"
    };

    Object.entries(student).forEach(([key, value]) => {
        console.log(key, ":", value);
    });
}


// 5. Set Iteration
function iterateSet() {
    let numbers = new Set([10, 20, 30, 40, 20]);

    numbers.forEach((value) => {
        console.log(value);
    });
}


// 6. Map Iteration
function iterateMap() {
    let student = new Map([
        ["name", "Sourabh"],
        ["age", 25],
        ["city", "Mumbai"]
    ]);

    student.forEach((value, key) => {
        console.log(key, ":", value);
    });
}


// 7. Nested Array Iteration
function iterateNestedArray() {
    let numbers = [
        [10, 20],
        [30, 40],
        [50, 60]
    ];

    numbers.forEach((row, index) => {
        console.log("Row:", index);

        row.forEach((value) => {
            console.log(value);
        });
    });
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
