/*
An arrow function is a shorter way of writing a function in JavaScript. It uses the => symbol.
node '.\Functions\7.ArrowFunction.js'     
*/
let addition = (a, b) => {
    return a + b;
};

console.log(addition(10, 20));


// 1. forEach() - Iterate elements
function forEachExample() {
    let arr = [10, 20, 30, 40];

    arr.forEach(value => {
        console.log(value);
    });
}


// 2. map() - Modify each element
function mapExample() {
    let arr = [1, 2, 3, 4];

    let result = arr.map(value => value * 2);

    console.log(result);
}


// 3. filter() - Get even numbers
function filterExample() {
    let arr = [10, 15, 20, 25, 30];

    let result = arr.filter(value => value % 2 === 0);

    console.log(result);
}


// 4. reduce() - Calculate sum
function reduceExample() {
    let arr = [10, 20, 30, 40];

    let result = arr.reduce((total, value) => total + value, 0);

    console.log(result);
}


// 5. find() - Find first matching element
function findExample() {
    let arr = [10, 20, 30, 40];

    let result = arr.find(value => value > 20);

    console.log(result);
}


// 6. findIndex() - Find element index
function findIndexExample() {
    let arr = [10, 20, 30, 40];

    let result = arr.findIndex(value => value === 30);

    console.log(result);
}


// 7. some() - Check whether any element matches
function someExample() {
    let arr = [10, 20, 30, 40];

    let result = arr.some(value => value > 35);

    console.log(result);
}


// 8. every() - Check whether all elements match
function everyExample() {
    let arr = [10, 20, 30, 40];

    let result = arr.every(value => value > 5);

    console.log(result);
}


// 9. sort() - Ascending order
function sortExample() {
    let arr = [40, 10, 30, 20];

    let result = arr.sort((a, b) => a - b);

    console.log(result);
}


// 10. flatMap() - Map and flatten
function flatMapExample() {
    let arr = [1, 2, 3];

    let result = arr.flatMap(value => [value, value * 2]);

    console.log(result);
}


// Calling All Functions
forEachExample();
mapExample();
filterExample();
reduceExample();
findExample();
findIndexExample();
someExample();
everyExample();
sortExample();
flatMapExample();


// 1. Convert to uppercase
function upperCaseExample() {
    let name = "sourabh";

    let result = name.split("").map(char => char.toUpperCase()).join("");

    console.log(result);
}


// 2. Convert to lowercase
function lowerCaseExample() {
    let name = "SOURABH";

    let result = name.toLowerCase();

    console.log(result);
}


// 3. Reverse a string
function reverseString() {
    let name = "Sourabh";

    let result = name.split("").reverse().join("");

    console.log(result);
}


// 4. Count characters
function countCharacters() {
    let name = "Sourabh";

    let result = name.split("").reduce(count => count + 1, 0);

    console.log(result);
}


// 5. Remove spaces
function removeSpaces() {
    let name = "My Name Is Sourabh";

    let result = name.replaceAll(" ", "");

    console.log(result);
}


// Calling Functions
upperCaseExample();
lowerCaseExample();
reverseString();
countCharacters();
removeSpaces();

function objectExample() {
    let student = {
        name: "Sourabh",
        age: 25,
        city: "Mumbai"
    };

    // Get object keys
    let keys = Object.keys(student);
    console.log(keys);

    // Get object values
    let values = Object.values(student);
    console.log(values);

    // Get key-value pairs
    let entries = Object.entries(student);
    console.log(entries);

    // Iterate using forEach and arrow function
    Object.entries(student).forEach(([key, value]) => {
        console.log(key, ":", value);
    });
}

objectExample();