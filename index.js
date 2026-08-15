// Pbl - 1
const message = (name, age) => {
    return `${name} is ${age} years old`;
}
// console.log(message("Amina", 22));


// pbl -- 2

function products(){
    let name = "Laptop";
    let price = 45000;
    let isAvailable = true;
    return `${name} cost ${price} and is available: ${isAvailable}`;
}

// console.log(products())


// pbl--3

let students = ["Amina", "Rahim", "Karim", "Salma", "Rafi"];
    
// console.log(`Total student: ${students.length}`);


// pbl---5
const user = {
  name: "Amina"
};

const email = user.email || "Not provided";

console.log(`Name: ${user.name}, Email: ${email}`);