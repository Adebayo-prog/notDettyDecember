function negativeNumbers(numbers) { let count = 0;

for (let index = 0; index < numbers.length; index++) {
    if (numbers[index] < 0) {
        count++;
    }
}

return count;


}

let numbers = [76, -90, -3, -15, -20];

console.log("There are " + negativeNumbers(numbers) + " negative numbers in this array.");
