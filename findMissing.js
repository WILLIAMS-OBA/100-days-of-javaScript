let numbers = [1, 2, 3, 5, 6, 7, 8];

function missingNumber(numbers) {

    let total = 0;
    let expectedTotal = 0;

    for (let index = 0; index < numbers.length; index++) {

        total += numbers[index];

    }

   
    for (let count = 1; count <= numbers.length + 1; count++) {

        expectedTotal += count;

    }

    return expectedTotal - total;
}

console.log(missingNumber(numbers));
