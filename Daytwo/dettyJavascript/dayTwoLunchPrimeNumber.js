const prompt = require("prompt-sync")();

let factor = Number(prompt("Enter a factor: "));
     

let count =0;

for(let number = 1; number <= factor; number++){

    if (factor%number ==0){
    count++;
    }
    }
    
if (count == 2){

console.log("It is a prime number");
  }
  
  else {
     console.log("It is not a prime number"); 
  }
  

