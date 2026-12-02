import java.util.Scanner;
public class PizzaWahala {
public static void main(String[] args){

Scanner inputCollection = new Scanner(System.in);

System.out.println ("Welcome to Mariam Pizza Joint" );
System.out.println(""" 
                          
                          ORDER DETAILS
                          
        Pizza Type        Number of Slices        Price per box
        Sapa size               4                      2,000
        Small Money             6                      2,900
        Big boys                8                      4,000
        Odogwu                  12                     5,200

        """);
        
       System.out.print("Enter Number of Guest: ");
       int numberOfGuest = inputCollection.nextInt();
       
       inputCollection.nextLine();
       
        System.out.print("Enter Pizza Type: ");
       String pizzaType = inputCollection.nextLine().toLowerCase();
       
       int numberOfSlices = 0;
       int pricePerBox = 0;
       
       if(pizzaType.equals("sapa size")) {
       numberOfSlices = 4;
       pricePerBox = 2500;
       
       }
       
       else if(pizzaType.equals("small money")) {
        numberOfSlices = 6;
        pricePerBox = 2900;
       }
       
       else if(pizzaType.equals("big boys")) {
        numberOfSlices = 8;
        pricePerBox = 4000;
       }
       
       else if(pizzaType.equals("odogwu")) {
        numberOfSlices = 12;
        pricePerBox = 5200;
       }
       
       int numberOfBoxes = (numberOfGuest + numberOfSlices - 1) / numberOfSlices;
       int totalSlices = numberOfBoxes * numberOfSlices;
       int leftOvers = totalSlices - numberOfGuest;
       int totalPrice = numberOfBoxes * pricePerBox;
       
       System.out.println("Order Details");
       System.out.println("Number of boxes of pizza to buy is " + numberOfBoxes + "boxes");
       System.out.println("Total slices is " + totalSlices);
       System.out.println("Number of Left over after served is " + leftOvers + " " +"slices");
       System.out.println("Price = " + totalPrice);
   }
}
