public class negativeNumberInArray {

    public static int negativeNumbers(int[] numbers) {
        int count = 0;
        for (int index = 0; index < numbers.length; index++) {
            if (numbers[index] < 0) {
                count++;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        int[] numbers = {76, -90, -3, -15, -20};
        System.out.println("There are " + negativeNumbers(numbers) + " negative numbers in this array.");
    }
}
