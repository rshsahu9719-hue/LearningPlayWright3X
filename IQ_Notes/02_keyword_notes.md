# JavaScript Keywords - Complete Guide

## What is a Keyword?

A **keyword** is a reserved word in JavaScript that has a special meaning for the language. You **cannot** use keywords as variable names, function names, or any other identifiers (labels). If you try, JavaScript will throw an error.

**Simple rule**: Keywords are the grammar of JavaScript. Just like English has reserved words like "if", "while", "for" that have specific meaning — JavaScript has them too.

---

## Complete List of JavaScript Keywords (63 total)

### 1. Variable Declaration Keywords
| Keyword | Purpose | Can you reassign? | Can you redeclare? | Scope | Example |
|---------|---------|-------------------|-------------------|-------|---------|
| `var` | Declare a variable | ✅ Yes | ✅ Yes | Function-scoped | `var x = 5;` |
| `let` | Declare a variable | ✅ Yes | ❌ No | Block-scoped | `let y = 5;` |
| `const` | Declare a constant | ❌ No | ❌ No | Block-scoped | `const z = 5;` |

### 2. Control Flow Keywords
| Keyword | Purpose | Example |
|---------|---------|---------|
| `if` | Execute code if condition is true | `if (x > 5) { }` |
| `else` | Execute code when `if` is false | `if (x) { } else { }` |
| `switch` | Select one of many code blocks | `switch (x) { }` |
| `case` | A specific value in switch | `case 5:` |
| `default` | Default case in switch | `default:` |
| `break` | Exit a loop or switch | `break;` |
| `continue` | Skip to next loop iteration | `continue;` |

### 3. Loop Keywords
| Keyword | Purpose | Use when |
|---------|---------|----------|
| `for` | Loop a fixed number of times | You know how many iterations |
| `while` | Loop while condition is true | You don't know iteration count |
| `do` | Execute loop body at least once | You need at least one execution |
| `in` | Loop over object properties | `for (let key in obj)` |
| `of` | Loop over iterable values | `for (let val of arr)` (ES6+) |

### 4. Function & Class Keywords
| Keyword | Purpose | Example |
|---------|---------|---------|
| `function` | Define a function | `function add(a, b) { }` |
| `return` | Return a value from function | `return x + y;` |
| `class` | Define a class | `class Person { }` |
| `extends` | Inherit from another class | `class Dog extends Animal { }` |
| `super` | Access parent class | `super()` or `super.method()` |
| `new` | Create an instance of a class | `new Person()` |
| `this` | Reference current object | `this.name` |
| `static` | Define static method/property | `static count() { }` |
| `get` | Define a getter | `get name() { }` |
| `set` | Define a setter | `set name(v) { }` |
| `constructor` | Special method in a class | `constructor(name) { }` |
| `async` | Declare async function | `async function fetch() { }` |
| `await` | Wait for a Promise (inside async) | `await fetch()` |
| `yield` | Pause/resume a generator | `yield value` |
| `function*` | Define a generator function | `function* gen() { }` |

### 5. Error Handling Keywords
| Keyword | Purpose | Example |
|---------|---------|---------|
| `try` | Test a block for errors | `try { riskyCode() }` |
| `catch` | Handle the error | `catch (err) { }` |
| `finally` | Always runs (error or not) | `finally { cleanup() }` |
| `throw` | Create/custom error | `throw new Error("Oops")` |

### 6. Value & Type Keywords
| Keyword | What it represents |
|---------|-------------------|
| `true` | Boolean - true value |
| `false` | Boolean - false value |
| `null` | Intentional absence of value |
| `undefined` | Variable declared but no value assigned |
| `NaN` | Not a Number (invalid math result) |
| `Infinity` | A number that is too large |

| Keyword | Purpose | Example |
|---------|---------|---------|
| `typeof` | Check data type of a value | `typeof x` → `"number"` |
| `instanceof` | Check if object is instance of class | `x instanceof Array` |
| `void` | Evaluate expression and return undefined | `void(0)` |
| `delete` | Delete a property from object | `delete obj.name` |

### 7. Module Keywords (ES6+)
| Keyword | Purpose | Example |
|---------|---------|---------|
| `import` | Import from another module | `import { x } from "./lib"` |
| `export` | Export from current module | `export const x = 5` |
| `from` | Specify module path | `import x from "./lib"` |
| `default` | Default export | `export default class { }` |
| `as` | Rename during import/export | `import { x as y }` |

### 8. Operator-Related Keywords
| Keyword | Purpose | Example |
|---------|---------|---------|
| `in` | Check if property exists in object | `"name" in obj` |
| `instanceof` | Check prototype chain | `arr instanceof Array` |
| `typeof` | Get type as string | `typeof 5 === "number"` |
| `new` | Create instance | `new Date()` |
| `delete` | Remove property | `delete obj.prop` |

### 9. Other Keywords
| Keyword | Purpose |
|---------|---------|
| `debugger` | Stop execution (for debugging) |
| `with` | Extend scope chain (avoid using) |
| `enum` | Reserved for future use |
| `implements` | Reserved (strict mode) |
| `interface` | Reserved (strict mode) |
| `let` | Reserved (strict mode) + used for variables |
| `package` | Reserved (strict mode) |
| `private` | Reserved (strict mode) |
| `protected` | Reserved (strict mode) |
| `public` | Reserved (strict mode) |
| `yield` | Reserved (strict mode) + used in generators |

---

## Keywords by Category - Comparison Table

| Category | Keywords | Used For |
|----------|----------|----------|
| **Declaration** | `var`, `let`, `const` | Creating variables |
| **Functions** | `function`, `return`, `async`, `await`, `yield` | Defining & controlling functions |
| **Classes** | `class`, `extends`, `super`, `static`, `constructor`, `get`, `set`, `new` | OOP / Object-oriented programming |
| **Conditions** | `if`, `else`, `switch`, `case`, `default` | Decision making |
| **Loops** | `for`, `while`, `do`, `break`, `continue`, `in`, `of` | Repetition |
| **Errors** | `try`, `catch`, `finally`, `throw` | Error handling |
| **Modules** | `import`, `export`, `from`, `default`, `as` | Code organization |
| **Values** | `true`, `false`, `null`, `undefined` | Representing values |
| **Operators** | `typeof`, `instanceof`, `in`, `delete`, `void`, `new` | Operations on values |
| **Special** | `this`, `super`, `debugger`, `with` | Special use cases |

---

## Easy Memory Trick

> **"Let me const a function class that extends and returns this super new thing. If it throws, try to catch it. While for loops continue, debugger awaits."**

---

## Quick Quiz

```javascript
// ❌ These throw errors:
let if = 5;        // 'if' is a keyword
let return = 10;   // 'return' is a keyword

// ✅ These are fine:
let If = 5;        // Capitalized - not reserved
let _return = 10;  // Underscore prefix - not reserved
```

> **Bottom line**: JavaScript has 63 reserved keywords. You don't need to memorize all of them — just remember that any word that "does something special" in JS is probably a keyword you can't use as a variable name. Your code editor will highlight them in a different color!
