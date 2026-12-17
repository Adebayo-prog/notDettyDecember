function verses(day, days, gifts) {

    console.log("\nOn the " + days[day - 1] +
        " day of Christmas, my true love sent to me:");

    for (let index = day - 1; index >= 0; index--) {

        if (index === 0 && day > 1) {
            console.log("And a partridge in a pear tree.");

        }
        else if (index === 0) {
            console.log(gifts[index] + ".");

        }
        else {
            console.log(gifts[index] + ",");
        }
    }
}

function main() {

    let days = [
        "first", "second", "third", "fourth",
        "fifth", "sixth", "seventh", "eighth",
        "ninth", "tenth", "eleventh", "twelfth"
    ];

    let gifts = [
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
    ];

    for (let day = 1; day <= 12; day++) {

        verses(day, days, gifts);

    }
}

main();
