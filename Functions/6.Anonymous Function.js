/*
An anonymous function is a function without a name. We generally assign it to a variable.
node '.\Functions\6.Anonymous Function.js'
*/

const greet = function() {
    console.log("Hello JavaScript");
};
//Here, the function itself has no name, but it is assigned to the variable greet.
greet();

let addition = function(a, b) {
    console.log(a + b);
};

addition(10, 20);

let multiply = function(a, b) {
    return a * b;
};

console.log(multiply(10, 5));


// 1. forEach() - Iterate elements
function forEachExample() {
    let arr = [10, 20, 30, 40];

    arr.forEach(function(value) {
        console.log(value);
    });
}


// 2. map() - Modify each element
function mapExample() {
    let arr = [1, 2, 3, 4];

    let result = arr.map(function(value) {
        return value * 2;
    });

    console.log(result);
}


// 3. filter() - Filter elements
function filterExample() {
    let arr = [10, 15, 20, 25, 30];

    let result = arr.filter(function(value) {
        return value > 20;
    });

    console.log(result);
}


// 4. reduce() - Calculate total
function reduceExample() {
    let arr = [10, 20, 30, 40];

    let result = arr.reduce(function(total, value) {
        return total + value;
    }, 0);

    console.log(result);
}


// 5. find() - Find first matching element
function findExample() {
    let arr = [10, 20, 30, 40];

    let result = arr.find(function(value) {
        return value > 20;
    });

    console.log(result);
}


// 6. findIndex() - Find element index
function findIndexExample() {
    let arr = [10, 20, 30, 40];

    let result = arr.findIndex(function(value) {
        return value === 30;
    });

    console.log(result);
}


// 7. some() - Check if any element matches
function someExample() {
    let arr = [10, 20, 30, 40];

    let result = arr.some(function(value) {
        return value > 35;
    });

    console.log(result);
}


// 8. every() - Check if all elements match
function everyExample() {
    let arr = [10, 20, 30, 40];

    let result = arr.every(function(value) {
        return value > 5;
    });

    console.log(result);
}


// 9. sort() - Sort elements
function sortExample() {
    let arr = [40, 10, 30, 20];

    let result = arr.sort(function(a, b) {
        return a - b;
    });

    console.log(result);
}


// 10. flatMap() - Map and flatten
function flatMapExample() {
    let arr = [1, 2, 3];

    let result = arr.flatMap(function(value) {
        return [value, value * 2];
    });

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
