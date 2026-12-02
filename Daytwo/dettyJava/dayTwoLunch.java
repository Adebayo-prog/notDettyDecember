import java.util.Scanner;
public class dayOneBreakfast {
public static void main(String[] args){
Scanner input = new Scanner(System.in);

int balance = 1000;
int  ATMmenu =0;
int withdraw = 0;
int deposit = 0;
  while (ATMmenu != 4){
   System.out.print ( """
>>>>>>>>>> ATM MACHINE <<<<<<<<<<

Press 1 for Deposit
Press 2 for withdraw
Press 3 for check balance
press 4 Exit

>>>>>>>>>> WELCOME <<<<<<<<<<
""" );  

    
    System.out.print("Enter a number: ");
     ATMmenu = input.nextInt();

    switch (ATMmenu) {
        case 1:
            System.out.print("Enter Deposit Amount: ");
             deposit = input.nextInt();
            balance = deposit + balance;
            System.out.println("Your balance is " + balance);
            break;
            

        case 2:
            System.out.print("Enter Amount to Withdraw: ");
             withdraw = input.nextInt();
            if (balance >= withdraw){
                balance = balance - withdraw;
                System.out.println("Your balance is" + balance);
                }
                
            else {
                System.out.println("Insufficient fund");
                
                }
        case 3:
            
            System.out.println("Your Bank Balance is " + balance);

        case 4:
            System.out.println("Thank you for banking with us!!!");
         break;   
    }
  }
}
}
