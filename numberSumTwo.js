const prompt = require("prompt-sync")();

let number = Number(prompt("Enter number: "))

let sum =0;
    while(number != 0){
    
        let digit = number % 10;

        sum += digit;

        number = Math.floor(number / 10)    
    
    }
    
    if (sum < 10){
        console.log(sum)}
        
        else {
        let temp = sum
        sum = 0;
    
        while(temp != 0){
    
        let digit = temp % 10;

        sum += digit;

        temp = Math.floor(temp / 10)    
    
    }
    
    }
    
    console.log(sum)
