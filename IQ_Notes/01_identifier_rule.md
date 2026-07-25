# JavaScript Identifier Rules - Part 1

## What is an Identifier?

An **identifier** is simply a **name** you give to a variable, function, class, or object property. Think of it like a nametag — you use it to refer to something in your code.

**Examples:**
```javascript
let myName = "John";   // myName is an identifier
function sayHi() {}    // sayHi is an identifier
class UserAccount {}   // UserAccount is an identifier
const PI = 3.14;       // PI is an identifier
```

---

## The 5 Golden Rules of Identifiers

### Rule 1: Allowed Characters Only
You can only use these characters in an identifier:

| Allowed | Examples |
|---------|----------|
| Letters (a-z, A-Z) | `name`, `UserName`, `x` |
| Digits (0-9) | `car1`, `item2`, `total99` |
| Underscore (_) | `_count`, `_private`, `__proto__` |
| Dollar Sign ($) | `$`, `$value`, `jQuery$` |

```javascript
// ✅ Valid
let name = "John";
let car1 = "Tesla";
let _count = 10;
let $element = "#id";

// ❌ Invalid
let user-name = "John";    // Hyphen not allowed
let first.name = "John";   // Dot not allowed
let car@r = "Tesla";       // @ sign not allowed
let total% = 100;          // % not allowed
```

### Rule 2: Cannot Start with a Digit

| Starts with letter | Starts with _ or $ | ❌ Starts with digit |
|-------------------|-------------------|---------------------|
| `car1` ✅ | `_car` ✅ | `1car` ❌ |
| `name2` ✅ | `$name` ✅ | `2name` ❌ |
| `item99` ✅ | `_123` ✅ | `99items` ❌ |

```javascript
// ✅ Valid
let car1 = "Tesla";
let _2fast = "not a car";

// ❌ Invalid
let 1car = "Tesla";    // Cannot start with number
let 99problems = true; // Cannot start with number
```

### Rule 3: Case-Sensitive

JavaScript treats uppercase and lowercase letters as **completely different**:

```javascript
let name = "John";
let Name = "Jane";
let NAME = "Jim";

console.log(name);  // "John"
console.log(Name);  // "Jane"
console.log(NAME);  // "Jim"
// All three are DIFFERENT variables!
```

### Rule 4: Cannot Use Reserved Keywords

You cannot use JavaScript keywords as identifiers:

| ❌ Invalid (Keywords) | ✅ Valid Alternatives |
|----------------------|---------------------|
| `let let = 5;` | `let value = 5;` |
| `let if = true;` | `let isReady = true;` |
| `let return = 10;` | `let result = 10;` |
| `let class = "A";` | `let grade = "A";` |
| `let new = Object();` | `let obj = Object();` |
| `let function = () => {};` | `let fn = () => {};` |
| `let const = 100;` | `let constant = 100;` |
| `let for = 0;` | `let index = 0;` |

### Rule 5: Unicode Support (ES6+)

JavaScript allows Unicode letters in identifiers (but **avoid this in real code**):

```javascript
// ✅ Technically valid, but don't do this
let ñoño = "weird";
let π = 3.14159;
let 你好 = "hello";
```

> **Just stick to English letters, numbers, _, and $ — it's cleaner.**

---

## Quick Validation Table

| Identifier | Valid? | Why? |
|------------|--------|------|
| `name` | ✅ Yes | Simple letters |
| `firstName` | ✅ Yes | CamelCase |
| `_private` | ✅ Yes | Starts with underscore |
| `$value` | ✅ Yes | Starts with dollar |
| `car1` | ✅ Yes | Ends with digit |
| `user_name` | ✅ Yes | Underscore in middle |
| `_` | ✅ Yes | Just underscore (common convention) |
| `$` | ✅ Yes | Just dollar sign (jQuery convention) |
| `1name` | ❌ No | Starts with digit |
| `first-name` | ❌ No | Hyphen not allowed |
| `first.name` | ❌ No | Dot not allowed |
| `let` | ❌ No | Reserved keyword |
| `class` | ❌ No | Reserved keyword |
| `my var` | ❌ No | Space not allowed |

---

## Popular Naming Conventions (Not Rules, But Follow These)

| Convention | Example | Used For |
|------------|---------|----------|
| **camelCase** | `firstName`, `getUserData` | Variables, Functions ✅ |
| **PascalCase** | `UserAccount`, `CarModel` | Classes ✅ |
| **snake_case** | `first_name`, `get_user_data` | Some devs use it |
| **kebab-case** | `first-name` | ❌ Not allowed in JS! |
| **UPPER_SNAKE_CASE** | `MAX_VALUE`, `API_KEY` | Constants ✅ |
| `_` prefix | `_privateVar` | Private (convention) |
| `$` prefix | `$element` | DOM elements (jQuery) |

> **Bottom line for Part 1**: An identifier = a name. Use letters, digits (not at start), `_`, and `$`. Case matters. Avoid keywords.
