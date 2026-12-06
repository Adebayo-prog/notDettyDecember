public static void main(String[] args) {

    int[] array1 = {1, 3, 5, 7};
    int[] array2 = {2, 4, 6, 8};

    int[] result = new int[array1.length + array2.length];

    int firstIndex = 0;
    int secondIndex = 0;
    int resultIndex = 0;

    while (firstIndex < array1.length && secondIndex < array2.length) {

        if (array1[firstIndex] < array2[secondIndex]) {
            result[resultIndex] = array1[firstIndex];
            firstIndex++;
        } else {
            result[resultIndex] = array2[secondIndex];
            secondIndex++;
        }

        resultIndex++;
    }

    while (firstIndex < array1.length) {
        result[resultIndex] = array1[firstIndex];
        firstIndex++;
        resultIndex++;
    }

    while (secondIndex < array2.length) {
        result[resultIndex] = array2[secondIndex];
        secondIndex++;
        resultIndex++;
    }

    for (int number : result) {
        System.out.print(number + " ");
    }
}

