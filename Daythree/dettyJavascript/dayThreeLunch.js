let originalArray = [1, 2, 2, 3, 1];

let uniqueArray = [];
let count = 0;

for (let currentIndex = 0; currentIndex < originalArray.length; currentIndex++) {

    let isDuplicate = false;

    for (let uniqueIndex = 0; uniqueIndex < count; uniqueIndex++) {

        if (originalArray[currentIndex] === uniqueArray[uniqueIndex]) {
            isDuplicate = true;
            break;
        }
    }

    if (!isDuplicate) {
        uniqueArray[count] = originalArray[currentIndex];
        count++;
    }
}

let resultArray = [];

for (let copyIndex = 0; copyIndex < count; copyIndex++) {
    resultArray[copyIndex] = uniqueArray[copyIndex];
}

console.log(resultArray);

