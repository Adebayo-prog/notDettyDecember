import java.util.Scanner;
public class backToSenderLogistics {
public static void main(String...args){

Scanner inputCollection = new Scanner(System.in);

System.out.print("Please Enter number of successful deliveries: ");
int numberOfDelivery = inputCollection.nextInt();

int basePay = 5000;
int amountPerParcel = 0;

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
  
  int riderWage = (numberOfDelivery * amountPerParcel) + basePay;
  
  System.out.println("The rider's wage for the day is: " + riderWage);
  
    }
}
