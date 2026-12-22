
function objectMethods() {

    let person = {
        name: "Sourabh",
        age: 28,
        city: "Mumbai"
    };

    // 1. Object.keys() - Returns all keys
    console.log("Keys:", Object.keys(person));

    // 2. Object.values() - Returns all values
    console.log("Values:", Object.values(person));

    // 3. Object.entries() - Returns key-value pairs
    console.log("Entries:", Object.entries(person));

    // 4. Object.assign() - Copies properties
    let newPerson = Object.assign({}, person);
    console.log("Assign:", newPerson);

    // 5. Object.hasOwn() - Checks property existence
    console.log("Has Name:", Object.hasOwn(person, "name"));

    // 6. Object.is() - Compares two values
    console.log("Is Equal:", Object.is(10, 10));

    // 7. Object.freeze() - Prevents modification
    let frozen = { name: "Sourabh" };
    Object.freeze(frozen);
    frozen.name = "Rahul";
    console.log("Freeze:", frozen.name);

    // 8. Object.seal() - Prevents adding/deleting properties
    let sealed = { age: 28 };
    Object.seal(sealed);
    sealed.age = 30;
    console.log("Seal:", sealed.age);

    // 9. Object.fromEntries() - Converts entries into object
    let entries = [["name", "Sourabh"], ["age", 28]];
    console.log("From Entries:", Object.fromEntries(entries));

    // 10. Object.getOwnPropertyNames()
    console.log("Property Names:", Object.getOwnPropertyNames(person));

    // 11. Object.getPrototypeOf()
    console.log("Prototype:", Object.getPrototypeOf(person));

}

// Function call
objectMethods();
