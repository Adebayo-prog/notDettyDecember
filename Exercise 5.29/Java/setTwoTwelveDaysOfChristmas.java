public class setTwoTwelveDaysOfChristmasArray {

       public static void verses(int day, String[] days, String[] gifts) {
     
        System.out.println("\nOn the " + days[day - 1] + " day of Christmas, my true love sent to me:");

        for (int index = day - 1; index >= 0; index--) {

            if (index == 0 && day > 1) {
              System.out.println("And a partridge in a pear tree.");
          
            }
            else if (index == 0) {
                System.out.println(gifts[index] + ".");
            }
            else {
                System.out.println(gifts[index] + ",");
            }
        }
    }

    public static void main(String[] args) {
       
        String[] days = {
            "first", "second", "third", "fourth",
            "fifth", "sixth", "seventh", "eighth",
            "ninth", "tenth", "eleventh", "twelfth"
        };
        
        String[] gifts = {
            "A partridge in a pear tree",
            "Two turtle doves",
            "Three French hens",
            "Four calling birds",
            "Five gold rings",
            "Six geese a-laying",
            "Seven swans a-swimming",
            "Eight maids a-milking",
            "Nine ladies dancing",
            "Ten lords a-leaping",
            "Eleven pipers piping",
            "Twelve drummers drumming"
        };

       
        for (int day = 1; day <= 12; day++) {

            verses(day, days, gifts);

        }
    }
}
