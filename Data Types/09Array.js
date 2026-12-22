//node '.\Data Types\09Array.js'
let numbers = [10, 20, 30, 40, 20];

// FUNCTION 1: Adding, Removing, Searching and Updating
function arrayMethods() {

    console.log("Original:", numbers);

    console.log("Push:", numbers.push(50), numbers);
    console.log("Pop:", numbers.pop(), numbers);

    console.log("Unshift:", numbers.unshift(5), numbers);
    console.log("Shift:", numbers.shift(), numbers);

    console.log("IndexOf:", numbers.indexOf(20));
    console.log("LastIndexOf:", numbers.lastIndexOf(20));
    console.log("Includes:", numbers.includes(30));

    console.log("Find:", numbers.find(n => n > 20));
    console.log("FindIndex:", numbers.findIndex(n => n > 20));

    console.log("Slice:", numbers.slice(1, 3));
    console.log("Splice:", numbers.splice(1, 1));

    console.log("Concat:", numbers.concat([60, 70]));
    console.log("Join:", numbers.join("-"));
    console.log("At:", numbers.at(-1));

    console.log("IsArray:", Array.isArray(numbers));
}

// FUNCTION 2: Iteration, Sorting and Transformation
function arrayOperations() {

    console.log("ForEach:");
    numbers.forEach(n => console.log(n));

    console.log("Map:", numbers.map(n => n * 2));
    console.log("Filter:", numbers.filter(n => n > 20));

    console.log("Find:", numbers.find(n => n > 20));

    console.log("Reduce:", numbers.reduce((sum, n) => sum + n, 0));

    console.log("Every:", numbers.every(n => n > 5));
    console.log("Some:", numbers.some(n => n > 30));

    console.log("Sort:", [...numbers].sort((a, b) => a - b));
    console.log("Reverse:", [...numbers].reverse());

    console.log("Flat:", [1, [2, 3], [4, 5]].flat());

    console.log("From:", Array.from("HELLO"));
    console.log("Of:", Array.of(10, 20, 30));

    console.log("Keys:", [...numbers.keys()]);
    console.log("Values:", [...numbers.values()]);
    console.log("Entries:", [...numbers.entries()]);
}

// Calling functions
arrayMethods();
arrayOperations();
