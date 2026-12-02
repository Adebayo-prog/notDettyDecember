const prompt = require("prompt-sync")();
 result = "";
while (true){

    let number = prompt("Enter a number between 1 and 15 or enter 22 to end the program: ");
    
    if(number==22){
    console.log("\nEnding program");
        break;
    }
      
  
  else if (number > 1 && number <= 15){
          for (let stars = 0; stars < number; stars++) {
          result += "*";
                
          
        } 
 
   result+="\n";
 }
    else {
     console.log("Invalid input");
    } 
 } 
console.log(result);
   

