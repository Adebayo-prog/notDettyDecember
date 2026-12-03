const sentence = "You are the handicap you must face.";

const words = sentence.split(" ");

let count = 0;


for (const word of words) {
    if (word.length > 5) {
        count++;
    }
}

console.log("The Words longer than 5 letters in a sentence: " + count);
