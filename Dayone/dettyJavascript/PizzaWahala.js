const prompt = require ("prompt-sync")();

console.log("Welcome to Mariam Pizza Joint" );
console.log("ORDER DETAILS");
console.log("Pizza Type        Number of Slices        Price per box");      
console.log("Sapa size               4                      2,000"); 
console.log("Small Money             6                      2,900"); 
console.log("Big boys                8                      4,000"); 
console.log("Odogwu                  12                     5,200"); 
 
        
     let numberOfGuest = prompt("Enter Number of Guest: ");

       
       let pizzaType = prompt("Enter Pizza Type: ");
       
       
       let numberOfSlices = 0;
       let pricePerBox = 0;
       
       if(pizzaType==("sapa size")) {
       numberOfSlices = 4;
       pricePerBox = 2500;
       
       }
       
       else if(pizzaType==("small money")) {
        numberOfSlices = 6;
        pricePerBox = 2900;
       }
       
       else if(pizzaType==("big boys")) {
        numberOfSlices = 8;
        pricePerBox = 4000;
       }
       
       else if(pizzaType==("odogwu")) {
        numberOfSlices = 12;
        pricePerBox = 5200;
       }
       
       let numberOfBoxes = (numberOfGuest + numberOfSlices - 1) / numberOfSlices;
       let totalSlices = numberOfBoxes * numberOfSlices;
       let leftOvers = totalSlices - numberOfGuest;
       let totalPrice = numberOfBoxes * pricePerBox;
       
       console.log("Order DEtails");
       console.log("NUmber of boxes of pizza to buy is " + numberOfBoxes + "boxes");
       console.log("Total slices is " + totalSlices);
       console.log("NUmber of Left over after served is " + leftOvers + "slices");
       console.log("Price = " + totalPrice);

