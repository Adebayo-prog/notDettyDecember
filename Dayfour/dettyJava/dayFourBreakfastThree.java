public class arrayIndexValues{
    public static void main(String[] args) {
        int[] numbers = {10, 20, 30, 40, 50};
        int target = 30;
        int position = -1;

        for (int digits = 0; digits < numbers.length; digits++) {
            if (numbers[digits] == target) {
                position = digits;
                break;
            }
        }

        System.out.println("Index = " + position);
    }
}

