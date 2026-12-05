import java.util.Arrays;

public class Main {
    public static void main(String[] args) {

        int[] originalArray = {1, 2, 2, 3, 1};

        int[] uniqueArray = new int[originalArray.length];
        int count = 0;

        for (int currentIndex = 0; currentIndex < originalArray.length; currentIndex++) {

            boolean isDuplicate = false;

            for (int uniqueIndex = 0; uniqueIndex < count; uniqueIndex++) {

                if (originalArray[currentIndex] == uniqueArray[uniqueIndex]) {
                    isDuplicate = true;
                    break;
                }
            }

            if (!isDuplicate) {
                uniqueArray[count] = originalArray[currentIndex];
                count++;
            }
        }

        int[] resultArray = new int[count];

        for (int copyIndex = 0; copyIndex < count; copyIndex++) {
            resultArray[copyIndex] = uniqueArray[copyIndex];
        }

        System.out.println(Arrays.toString(resultArray));
    }
}

