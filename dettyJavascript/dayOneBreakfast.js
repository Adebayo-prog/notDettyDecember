const prompt = require ("prompt-sync")();
function toUpperCase(sentence){

   newsentence = sentence.toUpperCase();
    return newsentence
    
}
sentence = prompt("Enter a Word or Sentence in lowercase: ");
console.log(toUpperCase(sentence));



