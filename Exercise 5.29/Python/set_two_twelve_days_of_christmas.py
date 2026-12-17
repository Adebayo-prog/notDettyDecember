def verses(day, days, gifts):

    print("\nOn the " + days[day - 1] +
          " day of Christmas, my true love sent to me:")

    index = day - 1

    while index >= 0:

        if index == 0 and day > 1:
            print("And a partridge in a pear tree.")

        elif index == 0:
            print(gifts[index] + ".")

        else:
            print(gifts[index] + ",")

        index -= 1


def main():

    days = [
        "first", "second", "third", "fourth",
        "fifth", "sixth", "seventh", "eighth",
        "ninth", "tenth", "eleventh", "twelfth"
    ]

    gifts = [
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
    ]

    for day in range(1, 13):
        verses(day, days, gifts)


main()

