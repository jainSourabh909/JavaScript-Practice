/*
 node .\Loops\01ForLoop.js
 
*/
// 1. String Iteration
function iterateString() {
    let name = "Sourabh";

    for (let i = 0; i < name.length; i++) {
        console.log(name[i]);
    }
}

// 2. Number Iteration
function iterateNumber() {
    let num = 10;

    for (let i = 1; i <= num; i++) {
        console.log(i);
    }
}

// 3. Array Iteration
function iterateArray() {
    let numbers = [10, 20, 30, 40, 50];

    for (let i = 0; i < numbers.length; i++) {
        console.log(numbers[i]);
    }
}

// 4. Object Iteration
function iterateObject() {
    let student = {
        name: "Sourabh",
        age: 25,
        city: "Mumbai"
    };

    let keys = Object.keys(student);

    for (let i = 0; i < keys.length; i++) {
        console.log(keys[i], ":", student[keys[i]]);
    }
}

// 5. Set Iteration
function iterateSet() {
    let numbers = new Set([10, 20, 30, 40, 20]);

    for (let i = 0; i < [...numbers].length; i++) {
        console.log([...numbers][i]);
    }
}

// 6. Map Iteration
function iterateMap() {
    let student = new Map([
        ["name", "Sourabh"],
        ["age", 25],
        ["city", "Mumbai"]
    ]);

    let entries = [...student];

    for (let i = 0; i < entries.length; i++) {
        console.log(entries[i][0], ":", entries[i][1]);
    }
}

// 7. Nested Array Iteration
function iterateNestedArray() {
    let numbers = [
        [10, 20],
        [30, 40],
        [50, 60]
    ];

    for (let i = 0; i < numbers.length; i++) {
        for (let j = 0; j < numbers[i].length; j++) {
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
