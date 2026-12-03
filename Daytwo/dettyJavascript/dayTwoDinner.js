let numbers = [];

console.log("Enter 5 numbers:");


for (let index = 0; index < 5; index++) {
    numbers[index] = Number(prompt("Enter a number:"));
}


let largest = numbers[0];

for (let index = 1; index < numbers.length; index++) {
    if (numbers[index] > largest) {
        largest = numbers[index];
    }
}


let secondLargest = numbers[0];

if (secondLargest === largest) {
    secondLargest = numbers[1];
}

for (let index = 0; index < numbers.length; index++) {
    if (numbers[index] !== largest && numbers[index] > secondLargest) {
        secondLargest = numbers[index];
    }
}

console.log("The Second largest number is " + secondLargest);

