function days(day) {

    switch (day) {
        case 1:
            console.log("First");
            break;
        case 2:
            console.log("Second");
            break;
        case 3:
            console.log("Third");
            break;
        case 4:
            console.log("Fourth");
            break;
        case 5:
            console.log("Fifth");
            break;
        case 6:
            console.log("Sixth");
            break;
        case 7:
            console.log("Seventh");
            break;
        case 8:
            console.log("Eighth");
            break;
        case 9:
            console.log("Ninth");
            break;
        case 10:
            console.log("Tenth");
            break;
        case 11:
            console.log("Eleventh");
            break;
        case 12:
            console.log("Twelfth");
            break;
    }
}

function gift(giftDay, mainDay) {

    switch (giftDay) {

        case 1:
            if (mainDay === 1) {
                console.log("A partridge in a pear tree.");
            } else {
                console.log("And a partridge in a pear tree.");
            }
            break;

        case 2:
            console.log("Two turtle doves,");
            break;

        case 3:
            console.log("Three French hens,");
            break;

        case 4:
            console.log("Four calling birds,");
            break;

        case 5:
            console.log("Five gold rings,");
            break;

        case 6:
            console.log("Six geese a-laying,");
            break;

        case 7:
            console.log("Seven swans a-swimming,");
            break;

        case 8:
            console.log("Eight maids a-milking,");
            break;

        case 9:
            console.log("Nine ladies dancing,");
            break;

        case 10:
            console.log("Ten lords a-leaping,");
            break;

        case 11:
            console.log("Eleven pipers piping,");
            break;

        case 12:
            console.log("Twelve drummers drumming,");
            break;
    }
}

function main() {

    for (let day = 1; day <= 12; day++) {

        console.log("\nOn the " + getDay(day) + " day of Christmas, my true love sent to me:");

        for (let giftDay = day; giftDay >= 1; giftDay--) {

            gift(giftDay, day);
        }
    }
}

function getDay(day) {

    switch (day) {
        case 1: return "First";
        case 2: return "Second";
        case 3: return "Third";
        case 4: return "Fourth";
        case 5: return "Fifth";
        case 6: return "Sixth";
        case 7: return "Seventh";
        case 8: return "Eighth";
        case 9: return "Ninth";
        case 10: return "Tenth";
        case 11: return "Eleventh";
        case 12: return "Twelfth";
    }
}

main();
