let numbers = [2, 3, 2, 5, 3, 2, 8, 5];

function countFrequency(numbers) {
    let frequency = {};

    for (let index = 0; index < numbers.length; index++) {
        let number = numbers[index];

        if (frequency[number]) {
            frequency[number]++;
        } else {
            frequency[number] = 1;
        }
    }

    return frequency;
}

console.log(countFrequency(numbers));
