let array1 = [1, 3, 5, 7];
let array2 = [2, 4, 6, 8];

let result = new Array(array1.length + array2.length);

let firstIndex = 0;
let secondIndex = 0;
let resultIndex = 0;

while (firstIndex < array1.length && secondIndex < array2.length) {

    if (array1[firstIndex] < array2[secondIndex]) {
        result[resultIndex] = array1[firstIndex];
        firstIndex++;
    } else {
        result[resultIndex] = array2[secondIndex];
        secondIndex++;
    }

    resultIndex++;
}

while (firstIndex < array1.length) {
    result[resultIndex] = array1[firstIndex];
    firstIndex++;
    resultIndex++;
}

while (secondIndex < array2.length) {
    result[resultIndex] = array2[secondIndex];
    secondIndex++;
    resultIndex++;
}

for (let number of result) {
    console.log(number);
}

