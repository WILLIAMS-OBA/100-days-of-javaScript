let numbers = [12, 45, 7, 89, 23, 67];

function secondLargest(numbers) {

    let largest = numbers[0];
    let second = numbers[0];

    for (let index = 0; index < numbers.length; index++) {

        if (numbers[index] > largest) {

            second = largest;
            largest = numbers[index];

        } else if (numbers[index] > second && numbers[index] < largest) {

            second = numbers[index];

        }

    }

    return second;
}

console.log(secondLargest(numbers));
