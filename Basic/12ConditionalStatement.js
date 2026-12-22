
function checkPositiveNegative() {
    let num = -10;

    if (num > 0) {
        console.log("Positive");
    } else if (num < 0) {
        console.log("Negative");
    } else {
        console.log("Zero");
    }
}
checkPositiveNegative();
function loginValidation() {
    let username = "admin";
    let password = "admin123";

    if (username === "admin") {

        if (password === "admin123") {
            console.log("Login Successful");
        } else {
            console.log("Invalid Password");
        }

    } else {
        console.log("Invalid Username");
    }
}
loginValidation();

function checkDay() {
    let day = 3;

    switch (day) {
        case 1:
            console.log("Monday");
            break;

        case 2:
            console.log("Tuesday");
            break;

        case 3:
            console.log("Wednesday");
            break;

        case 4:
            console.log("Thursday");
            break;

        case 5:
            console.log("Friday");
            break;

        default:
            console.log("Invalid Day");
    }
}

checkDay();
function largestOfTwo() {
    let a = 20;
    let b = 30;

    if (a > b) {
        console.log("A is largest");
    } else if (b > a) {
        console.log("B is largest");
    } else {
        console.log("Both are equal");
    }
}
function checkLeapYear() {
    let year = 2024;

    if (year % 400 === 0) {
        console.log("Leap Year");
    } else if (year % 100 === 0) {
        console.log("Not a Leap Year");
    } else if (year % 4 === 0) {
        console.log("Leap Year");
    } else {
        console.log("Not a Leap Year");
    }
}
checkLeapYear(); 