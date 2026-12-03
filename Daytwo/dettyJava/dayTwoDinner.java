
import java.util.Scanner;

public class SecondLargestNumber {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);

        
        int[] numbers = new int[5];
        System.out.println("Enter 5 numbers:");
        for (int index = 0; index < numbers.length; index++) {
            numbers[index] = input.nextInt();
        }

        
        int largest = numbers[0];
        for (int index = 1; index < numbers.length; index++) {
            if (numbers[index] > largest) {
                largest = numbers[index];
            }
        }

        
        int secondLargest = numbers[0];
        if (secondLargest == largest) {
            secondLargest = numbers[1];
        }

        for (int index = 0; index < numbers.length; index++) {
            if (numbers[index] != largest && numbers[index] > secondLargest) {
                secondLargest = numbers[index];
            }
        }

        System.out.println("The Second largest number is " + secondLargest);
        
    }
}

