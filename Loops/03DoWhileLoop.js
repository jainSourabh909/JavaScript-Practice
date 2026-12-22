/*
node .\Loops\03DoWhile.js  
*/
// 1. String Iteration
function iterateString() {
    let name = "Sourabh";
    let i = 0;

    do {
        console.log(name[i]);
        i++;
    } while (i < name.length);
}


// 2. Number Iteration
function iterateNumber() {
    let num = 10;
    let i = 1;

    do {
        console.log(i);
        i++;
    } while (i <= num);
}


// 3. Array Iteration
function iterateArray() {
    let numbers = [10, 20, 30, 40, 50];
    let i = 0;

    do {
        console.log(numbers[i]);
        i++;
    } while (i < numbers.length);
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

    do {
        console.log(keys[i], ":", student[keys[i]]);
        i++;
    } while (i < keys.length);
}


// 5. Set Iteration
function iterateSet() {
    let numbers = new Set([10, 20, 30, 40, 20]);
    let arr = [...numbers];
    let i = 0;

    do {
        console.log(arr[i]);
        i++;
    } while (i < arr.length);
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

    do {
        console.log(entries[i][0], ":", entries[i][1]);
        i++;
    } while (i < entries.length);
}


// 7. Nested Array Iteration
function iterateNestedArray() {
    let numbers = [
        [10, 20],
        [30, 40],
        [50, 60]
    ];

    let i = 0;

    do {
        let j = 0;

        do {
            console.log(numbers[i][j]);
            j++;
        } while (j < numbers[i].length);

        i++;
    } while (i < numbers.length);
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
