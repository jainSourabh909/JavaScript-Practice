/*
Rest parameters allow a function to accept multiple arguments and store them in an array.
*/
function addition(...numbers) {

    let sum = 0;

    for (let num of numbers) {
        sum += num;
    }

    return sum;
}

console.log(addition(10, 20));
console.log(addition(10, 20, 30));
console.log(addition(10, 20, 30, 40));