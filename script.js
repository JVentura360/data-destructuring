
// STEP 2: Array Destructuring
// Basic array destructuring
const fruits = ["Apple", "Banana", "Mango"];
const [first, second, third] = fruits;

console.log("First:", first);
console.log("Second:", second);
console.log("Third:", third);

// Skipping elements
const numbers = [10, 20, 30, 40];
const [a, , c] = numbers;

console.log("A:", a);
console.log("C:", c);


// STEP 3: Object Destructuring
const user = {
    name: "Jonel",
    age: 18,
    email: "jonel@example.com"
};

const { name, age } = user;

console.log("Name:", name);
console.log("Age:", age);


// STEP 4: Advanced Destructuring
// Nested destructuring
const student = {
id: 1,
info: {
    fullName: "Jonel Ventura",
    grades: {
    math: 90,
    science: 85
    }
}
};

const {
    info: {
        fullName,
        grades: { math, science }
        }
} = student;

console.log("Full Name:", fullName);
console.log("Math:", math);
console.log("Science:", science);

// Default values
const settings = {
    theme: "dark"
};

const { theme, fontSize = 16 } = settings;

console.log("Theme:", theme);
console.log("Font Size:", fontSize);

// Variable renaming
const product = {
    title: "Laptop",
    price: 50000
};

const { title: productName, price: cost } = product;

console.log("Product:", productName);
console.log("Cost:", cost);


// STEP 5: Destructuring in Functions
// Object destructuring in parameters
function displayUser({ name, age }) {
console.log(`User: ${name}, Age: ${age}`);
}

displayUser({
    name: "Jonel",
    age: 18
});

// Array destructuring in parameters
function sum([x, y]) {
    return x + y;
}

console.log("Sum:", sum([5, 10]));
