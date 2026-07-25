//====================================================================
// Topic: All Number Types in javascript
//====================================================================


/*
In javascript, there is only one type of number. It can be an integer or a floating-point number.

1. Integer: Whole numbers without a decimal point. Example: 5, -10, 0
2. Floating-point: Numbers with a decimal point. Example: 3.14, -0.5, 2.0
*/


// 1. Integer Literal

// Decimal base (base 10) - most common representation of numbers in everyday life.

let decimal = 42; // Decimal literal
console.log("Decimal:", decimal); // Decimal:  42


// Binay (Base 2) - used in computer systems and digital electronics.

let binary = 0b101010; // Binary literal
console.log("Binary:", binary); // Binary:  42

// Octal (Base 8) - used in some programming languages and file permissions in Unix-like systems.

let octal = 0o52; // Octal literal
console.log("Octal:", octal); // Octal:  42

// Hexadecimal (Base 16) - used in programming, especially for representing colors and memory addresses.

let hexadecimal = 0x2A; // Hexadecimal literal
console.log("Hexadecimal:", hexadecimal); // Hexadecimal:  42



// 2. Floating-point Literal

let flot1 = 3.14; // Floating-point literal
let flot2 = -0.5; // Floating-point literal
let flot3 = .5; // Floating-point literal    valid but avoid for readability.
let flot4 = 5.; // Floating-point literal    valid but avoid for readability.

console.log("Floating-point 1:", flot1); // Floating-point 1:  3.14 
console.log("Floating-point 2:", flot2); // Floating-point 2:  -0.5
console.log("Floating-point 3:", flot3);
console.log("Floating-point 4:", flot4);


//  Expotential notation

let exp1 = 1.5e3; // Exponential literal
let exp2 = 1.5e-3; // Exponential literal
let exp3 = 1.5E3; // Exponential literal

console.log("Exponential 1:", exp1); // Exponential 1:  1500
console.log("Exponential 2:", exp2); // Exponential 2:  0.0015
console.log("Exponential 3:", exp3); // Exponential 3:  1500

