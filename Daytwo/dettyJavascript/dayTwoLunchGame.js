const prompt = require("prompt-sync")();

let secretNumber = 80;
let number = Number(prompt("Guess the secret number from 1 to 100: "));

while (number !== secretNumber) {

    if (number > secretNumber) {
        console.log("The number you entered is too high!!!");
    }

    if (number < secretNumber) {
        console.log("The number you entered is too low!!!");
    }

    number = Number(prompt("Guess the secret number from 1 to 100: "));
}

console.log("Congratulations!!! You guessed right!");

