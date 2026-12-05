let numbers = [10, 20, 30, 40, 50];
let target = 30;
let position = -1;

for (let digits = 0; digits < numbers.length; digits++) {
    if (numbers[digits] === target) {
        position = digits;
        break;
    }
}

console.log("Index = " + position);

