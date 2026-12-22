/*
node .\Loops\05ForInLoop.js
*/
// 1. String Iteration
function iterateString() {
    let name = "Sourabh";

    for (let index in name) {
        console.log(index, ":", name[index]);
    }
}


// 2. Number Iteration
function iterateNumber() {
    let num = 10;

    for (let index in Array.from({ length: num }, (_, i) => i + 1)) {
        console.log(index);
    }
}


// 3. Array Iteration
function iterateArray() {
    let numbers = [10, 20, 30, 40, 50];

    for (let index in numbers) {
        console.log(index, ":", numbers[index]);
    }
}


// 4. Object Iteration
function iterateObject() {
    let student = {
        name: "Sourabh",
        age: 25,
        city: "Mumbai"
    };

    for (let key in student) {
        console.log(key, ":", student[key]);
    }
}


// 5. Set Iteration
function iterateSet() {
    let numbers = new Set([10, 20, 30, 40, 20]);

    for (let index in numbers) {
        console.log(index);
    }

    console.log("Set values using for...of:");

    for (let value of numbers) {
        console.log(value);
    }
}


// 6. Map Iteration
function iterateMap() {
    let student = new Map([
        ["name", "Sourabh"],
        ["age", 25],
        ["city", "Mumbai"]
    ]);

    for (let key in student) {
        console.log(key, ":", student[key]);
    }

    console.log("Map values using for...of:");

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

    for (let i in numbers) {
        for (let j in numbers[i]) {
            console.log(numbers[i][j]);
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
