let numbers = [10, 20, 30, 40, 50, 60];

function sumEvenIndexes(numbers) {
    let sum = 0;

    for (let index = 0; index < numbers.length; index++) {
        if (index % 2 === 0) {
            sum += numbers[index];
        }
    }

    return sum;
}

console.log(sumEvenIndexes(numbers));
