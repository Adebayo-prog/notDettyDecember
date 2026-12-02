const prompt = require ("prompt-sync")();

successfulDeliveries = prompt("Please Enter number of successful deliveries: ");

let basePay = 5000;
let amountPerParcel = 0;
let numberOfDelivery = 0;

if(numberOfDelivery < 50) {
  amountPerParcel = 160;
  }
  
  else if (numberOfDelivery > 50 && numberOfDelivery < 59) {
    amountPerParcel = 200;
  }
  
  else if (numberOfDelivery > 60 && numberOfDelivery < 69) {
    amountPerParcel = 250;
  }

  else if (numberOfDelivery > 70) {
    amountPerParcel = 500;
  }
  
  let riderWage = (numberOfDelivery * amountPerParcel) + basePay;
  
   console.log("The rider's wage for the day is: " + riderWage);
  

