import java.util.Scanner;
public class dayOneLunch {
public static void main(String[] args){
Scanner input = new Scanner(System.in);
 String result = "";
int[] array = {15};
while (true){

    System.out.println("\nEnter a number between 1 and 15 or enter 22 to end the program: ");
    int number = input.nextInt();
    
    if(number==22){
    System.out.println("Ending program");
        break;
    }
      
  
  else if (number > 1 && number <= 15){
          for (int stars = 0; stars < number; stars++) {
          result += "*";
                
          
        } 
 
   result+="\n";
 }
    else {
     System.out.print ("Invalid input");
    } 
 } 
System.out.println(result);
   }
}

