import java.util.Scanner;
public class dayTwoLunchPrimeNumber {
public static void main(String[] args){
Scanner input = new Scanner(System.in);

System.out.print("Enter a factor: ");
     int number = input.nextInt();

int count =0;

for(int factor = 1; factor <= number; factor++){

    if (number%factor ==0){
    count++;
    }
    }
    
if (count == 2){

System.out.println("It is a prime number");
  }
  
  else {
     System.out.println("It is not a prime number"); 
  }
  
  }
}
