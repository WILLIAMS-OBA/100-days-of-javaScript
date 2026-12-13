let numbers = [0, 5, 0, 3, 8, 0, 2];

let result = [];

for (let index = 0; index < numbers.length; index++) {

    if (numbers[index] !== 0) {
        result.push(numbers[index]);
    }

}

for(let count = numbers.length -1; count >= 0 ; count--){

    if (numbers[count] == 0){

    result.push(numbers[count])
    };
    
}



console.log(result);
