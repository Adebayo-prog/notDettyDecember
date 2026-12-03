         public class fibonacciNumbers {
    public static void main(String[] args) {
        int currentNumber = 0;
        int nextNumber = 1;

        while (currentNumber <= 100) {
            System.out.println(currentNumber + " ");

           
            nextNumber = currentNumber + nextNumber;
            currentNumber = nextNumber - currentNumber;
        }
    }
}

