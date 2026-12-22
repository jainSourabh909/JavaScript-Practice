/*
IIFE (Immediately Invoked Function Expression)
An IIFE is a function that executes immediately after it is defined.
node '.\Functions\9.IIFE.js'
*/
(function() {
    console.log("IIFE executed");
})();

(() => {
    console.log("Arrow IIFE executed");
})();