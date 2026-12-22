/*
node .\Loops\08Continue.js
*/

function continueExample() {

    for (let i = 1; i <= 10; i++) {

        if (i === 5) {
            continue;
        }

        console.log(i);

    }

}

continueExample();