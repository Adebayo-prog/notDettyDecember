import java.util.Scanner;
public class dayTwoLunchGame{
public static void main (String [] args){
Scanner input = new Scanner (System.in);

int secretNumber = 80;
System.out.print("Guess the secret number: ");
int number = input.nextInt();

  while (number!= secretNumber){
      if (number>secretNumber){
      System.out.println("The number you entered is too high!!!");
      }
      
      if (number<secretNumber){
      System.out.println("The number you entered is Too low!!!");
      }
      
System.out.print("Guess a secret number from 1 to 100: ");
number = input.nextInt();
}

System.out.println("Congratulations!!! You guessed right!");
  }
}
