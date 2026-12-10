const prompt = require("prompt-sync")();

let number = prompt("Enter number: ")

let seprated = 0;

let sum = 0;

if (number < 9){

console.log("Enter number more than one digit")

}
else {
while(number !=0){
    
     seprated = number % 10
     number = number / 10
     sum += seprated 
    
    



}
console.log(Math.floor(sum))
}
