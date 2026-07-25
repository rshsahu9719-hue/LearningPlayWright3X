//========================================================================================
// 3. NUMERIC SEPARATORS (ES2021_+)
//========================================================================================

let million = 1_000_000; // Numeric separator for better readability
let binarySep = 0b1010_0001; // Binary literal with numeric separator
let hexSep = 0xFF_FF_FF; // Hexadecimal literal with numeric separator

console.log("Million:", million);
copnsole.log("Binary with separator:", binarySep);
console.log("Hexadecimal with separator:", hexSep);




// 4. BigInt (ES2020_+)

let big = 9007199254740991n; // BigInt literal
let big2 = BigInt("9007199254740991"); // BigInt from string
let bigFromNum = BigInt(42); // BigInt from number


console.log("BigInt literal:", big);
console.log("BigInt from string:", big2);
console.log("BigInt from number:", bigFromNum);
console.log("Type of BigInt:", typeof big);


// 5. Special Numeric Values

// Infinity
console.log("Infinity:", Infinity);           // Infinity
console.log("1 / 0:", 1 / 0);                 // Infinity
console.log("-1 / 0:", -1 / 0);               // -Infinity
console.log("typeof Infinity:", typeof Infinity); // "number"

// -Infinity
console.log("-Infinity:", -Infinity);

// NaN (Not a Number) - result of invalid math
console.log("NaN:", NaN);                     // NaN
console.log("0 / 0:", 0 / 0);                 // NaN
console.log("'hello' * 2:", "hello" * 2);     // NaN
console.log("typeof NaN:", typeof NaN);       // "number" (quirky!)