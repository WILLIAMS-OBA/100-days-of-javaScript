let numbers = [12, 7, 4, 9, 16, 3, 20, 11];

function separateNumbers(numbers) {
    let even = [];
    let odd = [];

    for (let index = 0; index < numbers.length; index++) {
        if (numbers[index] % 2 === 0) {
            even.push(numbers[index]);
        } else {
            odd.push(numbers[index]);
        }
    }

    return [even, odd];
}

console.log(separateNumbers(numbers));
