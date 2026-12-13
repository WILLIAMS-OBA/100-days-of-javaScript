let numbers = [1, 2, 3, 2, 4, 1, 5, 3];

function removeDuplicate(numbers) {

    let result = [];

    for (let index = 0; index < numbers.length; index++) {

        let found = false;

        for (let count = 0; count < result.length; count++) {

            if (numbers[index] === result[count]) {
                found = true;
            }

        }

        if (found === false) {
            result.push(numbers[index]);
        }

    }

    return result;
}

console.log(removeDuplicate(numbers));
