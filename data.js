"use strict";
// pbl--4
const user = ["Alina", 22];
// console.log(`${user[0]} is ${user[1]} years old`);
const user = {
    name: "Amina"
};
const email = user.email || "Not provided";
console.log(`Name: ${user.name}, Email: ${email}`);
