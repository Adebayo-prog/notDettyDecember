public static String[] splitStrings(String input) {
    String[] words = input.split(" ");

    return words;
}

public static void main(String[] args) {

    String input = "Money na water";

    String[] result = splitStrings(input);

    System.out.println(Arrays.toString(result));
}

