/*
A recursive function calls itself until a stopping condition is reached.
node '.\Functions\11.RecursiveFunction.js'     
*/
function factorial(num) {

    if (num === 1 || num === 0) {
        return 1;
    }

    return num * factorial(num - 1);
}

console.log(factorial(5));