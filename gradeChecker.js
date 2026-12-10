const prompt =require("prompt-sync")();


let studentNumber = Number(prompt("Enter number of students: "));
let quizNumber = Number(prompt("Enter number of Quiz: "));




let score = [];
let counter = 1;
let counter2 = 0;
let sum = 0;
let counter3 = 0;
let studentSum = 0;


        console.log();
for(let index = 0; index < studentNumber; index++){
console.log(` ---  Student  ${counter} ---`)

    studentSum = 0;

    for(let count = 0; count < quizNumber; count++){


        score[counter2] = Number(prompt(`Score for quiz ${counter2 + 1}: `));
        studentSum += score[counter2];
           
        counter2++;
        }
        
        let studentAverage = studentSum / quizNumber;
        console.log(`Total for student ${counter}: ${studentSum}`);
        console.log(`Average for student ${counter}: ${studentAverage}`);
        console.log();
        
        
        counter2 = 0;
        sum = sum + studentSum;
        counter++;
    }

console.log(`Grand total of all scores: ${sum}`);
console.log(score);
