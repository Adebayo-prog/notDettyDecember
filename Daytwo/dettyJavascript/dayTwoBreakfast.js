const prompt = require("prompt-sync")();
function datingOrNOt(firstPetals, secondPetals){
    let relationshipCheck = false;    
    if(firstPetals % 2 == 0 && secondPetals % 2 == 0 || firstPetals % 2 != 0 && secondPetals % 2 != 0){
            relationshipCheck = true;        
    }
    
    return relationshipCheck;
}

let numberOfTimmyPetal = Number(prompt("Enter number of petals on Timmy's flower: "));

let numberOfSarahPetal = Number(prompt("Enter number of petals on Sarah's flower: "));

if(datingOrNOt(numberOfTimmyPetal, numberOfSarahPetal)){
    console.log("Get in jor!!!, they are in love.");
} else{
    console.log("No reason am, they are not in love!!!");
}
