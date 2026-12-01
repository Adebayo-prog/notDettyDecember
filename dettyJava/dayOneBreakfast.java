import java.util.Scanner;
public class dayOneBreakfast {
public static void main(String[] args){
Scanner input = new Scanner(System.in);

System.out.print("Enter a Word or Sentence in lowercase: ");
String sentence = input.nextLine();
System.out.println(upperCase(sentence));

}
public static String upperCase(String sentence){
 String newSentence = sentence.toUpperCase();
 return newSentence;
 
 }

}

