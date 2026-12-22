function stringMethods(){
let name = "Sourabh Jain";

// 1. Length
console.log(name.length); 

// 2. Uppercase
console.log(name.toUpperCase());

// 3. Lowercase
console.log(name.toLowerCase());

// 4. Character at index
console.log(name.charAt(0));

// 5. Find index
console.log(name.indexOf("Jain"));

// 6. Check value
console.log(name.includes("Sourabh"));

// 7. Extract string
console.log(name.slice(0, 7));

// 8. Replace
console.log(name.replace("Jain", "Kumar"));

// 9. Split
console.log(name.split(" "));

// 10. Concatenate
console.log(name.concat(" Welcome"));
}
stringMethods()
