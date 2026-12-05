public class sumOfAllNumbers {
    public static void main(String[] args) {
        int sum = 0;

        for (int number = 1; number <= 100; number++) {
            if (number % 5 == 0) {
                System.out.println(number);
                sum += number;
            }
        }

        System.out.println("Sum of all numbers= " + sum);
    }
}




