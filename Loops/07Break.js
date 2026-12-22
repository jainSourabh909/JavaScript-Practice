/*
> node .\Loops\07Break.js      
*/

function breakExample() {

    for (let i = 1; i <= 10; i++) {

        if (i === 5) {
            break;
        }

        console.log(i);

    }

}

breakExample();