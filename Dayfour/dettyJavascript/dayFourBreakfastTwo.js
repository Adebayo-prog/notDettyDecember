let sum = 0;

for (let number = 1; number <= 100; number++) {
    if (number % 5 === 0) {
        console.log(number);
        sum += number;
    }
}

console.log("Sum of all numbers= " + sum);

