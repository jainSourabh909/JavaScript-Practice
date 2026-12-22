/* 
COmmand-->node '.\Data Types\10TernaryOperator.js'
1. Syntax
condition ? expression_if_true : expression_if_false;
*/

// 1. Check Even or Odd
function evenOdd(num) {
    let result = num % 2 === 0 ? "Even" : "Odd";
    console.log(result);
}
evenOdd(10);


// 2. Check Positive or Negative
function positiveNegative(num) {
    let result = num >= 0 ? "Positive" : "Negative";
    console.log(result);
}
positiveNegative(-5);


// 3. Check Eligible for Voting
function voting(age) {
    let result = age >= 18 ? "Eligible" : "Not Eligible";
    console.log(result);
}
voting(25);


// 4. Find Largest of Two Numbers
function largest(a, b) {
    let result = a > b ? a : b;
    console.log("Largest:", result);
}
largest(10, 20);


// 5. Find Smallest of Two Numbers
function smallest(a, b) {
    let result = a < b ? a : b;
    console.log("Smallest:", result);
}
smallest(10, 20);


// 6. Pass or Fail
function passFail(marks) {
    let result = marks >= 40 ? "Pass" : "Fail";
    console.log(result);
}
passFail(75);


// 7. Grade Calculation (Nested Ternary)
function grade(marks) {
    let result = marks >= 90 ? "A Grade" :
                 marks >= 75 ? "B Grade" :
                 marks >= 60 ? "C Grade" :
                 marks >= 40 ? "D Grade" :
                 "Fail";

    console.log(result);
}
grade(85);


// 8. Check Empty or Not
function checkValue(value) {
    let result = value === "" ? "Empty" : "Not Empty";
    console.log(result);
}
checkValue("");


// 9. Check Login Status
function login(status) {
    let result = status ? "Login Successful" : "Login Failed";
    console.log(result);
}
login(true);


// 10. Find Maximum of Three Numbers
function maxNumber(a, b, c) {
    let result = a > b
        ? (a > c ? a : c)
        : (b > c ? b : c);

    console.log("Maximum:", result);
}
maxNumber(10, 30, 20);
