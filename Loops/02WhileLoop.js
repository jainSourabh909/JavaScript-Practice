/*
 node .\Loops\02WhileLoop.js
*/
// 1. String Iteration
function iterateString() {
    let name = "Sourabh";
    let i = 0;

    while (i < name.length) {
        console.log(name[i]);
        i++;
    }
}

// 2. Number Iteration
function iterateNumber() {
    let num = 10;
    let i = 1;

    while (i <= num) {
        console.log(i);
        i++;
    }
}

// 3. Array Iteration
function iterateArray() {
    let numbers = [10, 20, 30, 40, 50];
    let i = 0;

    while (i < numbers.length) {
        console.log(numbers[i]);
        i++;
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
    let i = 0;

    while (i < keys.length) {
        console.log(keys[i], ":", student[keys[i]]);
        i++;
    }
}

// 5. Set Iteration
function iterateSet() {
    let numbers = new Set([10, 20, 30, 40, 20]);
    let arr = [...numbers];
    let i = 0;

    while (i < arr.length) {
        console.log(arr[i]);
        i++;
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
    let i = 0;

    while (i < entries.length) {
        console.log(entries[i][0], ":", entries[i][1]);
        i++;
    }
}

// 7. Nested Array Iteration
function iterateNestedArray() {
    let numbers = [
        [10, 20],
        [30, 40],
        [50, 60]
    ];

    let i = 0;

    while (i < numbers.length) {
        let j = 0;

        while (j < numbers[i].length) {
            console.log(numbers[i][j]);
            j++;
        }

        i++;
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
