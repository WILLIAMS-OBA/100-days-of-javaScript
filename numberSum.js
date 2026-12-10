const prompt = require("prompt-sync")();

let number =prompt(" Enter Number: ")

let sum = 0;

let sum2 = 0;

for(let count = 0; count < number.length; count++){

    sum += Number(number.charAt(count))
    

}

console.log(sum);

sum = String(sum);

        if (sum >= 10 ){
        
        let temp = sum
        
        sum = 0;
    
            for(let count = 0; count < temp.length; count++){

                sum2 += Number(temp.charAt(temp))
                
            }
    
    }
    else break;

console.log(sum)
