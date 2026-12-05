public class Characters {
    public static void main(String[] args) {
        String string = "Semicolon";

        for (int index = 0; index < string.length(); index += 2) {
            System.out.print(string.charAt(index));
        }
    }
}

