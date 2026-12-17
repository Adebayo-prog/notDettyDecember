def days(day):

    match day:
        case 1:
            print("First", end="")
        case 2:
            print("Second", end="")
        case 3:
            print("Third", end="")
        case 4:
            print("Fourth", end="")
        case 5:
            print("Fifth", end="")
        case 6:
            print("Sixth", end="")
        case 7:
            print("Seventh", end="")
        case 8:
            print("Eighth", end="")
        case 9:
            print("Ninth", end="")
        case 10:
            print("Tenth", end="")
        case 11:
            print("Eleventh", end="")
        case 12:
            print("Twelfth", end="")


def gift(giftDay, mainDay):

    match giftDay:

        case 1:
            if mainDay == 1:
                print("A partridge in a pear tree.")
            else:
                print("And a partridge in a pear tree.")

        case 2:
            print("Two turtle doves,")

        case 3:
            print("Three French hens,")

        case 4:
            print("Four calling birds,")

        case 5:
            print("Five gold rings,")

        case 6:
            print("Six geese a-laying,")

        case 7:
            print("Seven swans a-swimming,")

        case 8:
            print("Eight maids a-milking,")

        case 9:
            print("Nine ladies dancing,")

        case 10:
            print("Ten lords a-leaping,")

        case 11:
            print("Eleven pipers piping,")

        case 12:
            print("Twelve drummers drumming,")


def main():

    for day in range(1, 13):

        print("\nOn the ", end="")

        days(day)

        print(" day of Christmas, my true love sent to me:")

        for giftDay in range(day, 0, -1):

            gift(giftDay, day)


main()
