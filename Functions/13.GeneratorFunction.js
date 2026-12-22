/*
A generator function can pause and resume execution using yield.
node .\Functions\13.GeneratorFunction.js
*/

function* numbers() {

    yield 10;
    yield 20;
    yield 30;

}

function generatorExample() {

    const result = numbers();

    console.log(result.next().value);
    console.log(result.next().value);
    console.log(result.next().value);

}

generatorExample();