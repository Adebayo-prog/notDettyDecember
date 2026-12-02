const prompt = require("prompt-sync")();

let balance = 1000;
let  ATMmenu =0;
let withdraw = 0;
let deposit = 0;

  while (ATMmenu != 4){
   console.log(">>>>>>>>>> ATM MACHINE <<<<<<<<<<");
   console.log("Press 1 for Deposit");
   console.log("Press 2 for withdraw");
   console.log("Press 3 for check balance");
   console.log("press 4 Exit");
   console.log(">>>>>>>>>> WELCOME <<<<<<<<<<");


    
   ATMmenu = Number(prompt("Enter a number: "));

switch (ATMmenu) {
    case 1:
        deposit = Number(prompt("Enter Deposit Amount: "));
        balance = deposit + balance;
        console.log("Your balance is " + balance);
        break;

    case 2:
        withdraw = Number(prompt("Enter Amount to Withdraw: "));
        if (balance >= withdraw) {
            balance = balance - withdraw;
            console.log("Your balance is " + balance);
        }
        else {
            console.log("Insufficient fund");
        }
        break;

    case 3:
        console.log("Your Bank Balance is " + balance);
        break;

    case 4:
        console.log("Thank you for banking with us!!!");
        break;

    default:
        console.log("Invalid option. Please try again.");
        break;
    }
}
