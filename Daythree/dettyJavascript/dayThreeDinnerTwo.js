let currentNumber = 0;
let nextNumber = 1;
let numbers = "";

while (currentNumber <= 100) {
    numbers += currentNumber + " ";

    nextNumber = currentNumber + nextNumber;
    currentNumber = nextNumber - currentNumber;
}

console.log(numbers.toString());


