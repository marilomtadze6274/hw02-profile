// profile.js - my profile card
// მუდმივი ცვლადები
const firstName = "mari";
const city = "tbilisi";
// ცვლადები, რომელთა შეცვლაც შეიძლება
let age = 19;
let sassionsDone = 1;
let favoriteColor = "blue";
// Boolean ტიპის ცვლადი
const isStudent = true;
// მონაცემების გამოტანა template literal-ით
console.log(`hi, i am ${firstName}.`);
console.log(`i live in ${city}.`);
console.log(`i am ${age} years old.`);
console.log(`my favorite color is ${favoriteColor}.`);
console.log(`am i a student? ${isStudent}.`);
// let ცვლადის შეცვლა
sassionsDone = 2;
console.log(`sessions completed: ${sassionsDone}`);
// მონაცემთა ტიპების შემოწმება
console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);