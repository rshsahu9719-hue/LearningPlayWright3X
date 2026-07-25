# JavaScript Identifier Rules - Part 2

## Recap: What We Learned in Part 1

| Rule | Summary |
|------|---------|
| **Rule 1** | Only letters, digits, `_`, and `$` are allowed |
| **Rule 2** | Cannot start with a digit |
| **Rule 3** | Case-sensitive (`name` ≠ `Name`) |
| **Rule 4** | Cannot use reserved keywords |
| **Rule 5** | Unicode is technically allowed (avoid it) |

---

## Part 2: Deeper Identifier Concepts

### 6. Identifier vs Variable — What's the Difference?

Many beginners confuse these. Let's clear it up:

| Concept | What it is | Example |
|---------|------------|---------|
| **Identifier** | The **name** you give | `myAge` |
| **Variable** | The **storage box** that holds a value | `let myAge = 25;` |
| **Value** | The **data** inside the box | `25` |

```javascript
let myAge = 25;
//    ^^^^   ^^
// Identifier  Value
// |_________|
//   Variable (identifier + value)
```

> **Identifier** = just the nametag. **Variable** = nametag + storage.

### 7. Scope Affects Identifiers

The same identifier name can exist in different scopes:

```javascript
let name = "Global";

function myFunction() {
  let name = "Local";  // Same identifier name, different scope
  console.log(name);   // "Local"
}

console.log(name);     // "Global" (the outer one)
```

| Scope | Can I access it here? |
|-------|----------------------|
| Global `name` | ✅ Everywhere |
| Function `name` | ❌ Only inside `myFunction` |

### 8. Identifier Shadowing

When an inner scope identifier **hides** an outer one:

```javascript
let fruit = "apple";

function test() {
  let fruit = "banana";  // This "shadows" the outer fruit
  console.log(fruit);    // "banana"
}

test();
console.log(fruit);      // "apple" — outer one is unchanged
```

Shadowing is like wearing a hoodie — the inner `fruit` hides the outer `fruit` while inside the function.

### 9. Hoisting with Identifiers

Variables declared with `var` are "hoisted" (moved to top). But `let` and `const` behave differently:

```javascript
// var is hoisted (initialized as undefined)
console.log(myVar);  // undefined (not error!)
var myVar = 10;

// let/const are hoisted but NOT initialized (Temporal Dead Zone)
console.log(myLet);  // ❌ ReferenceError!
let myLet = 10;
```

| Declaration | Hoisted? | Initialized? | Can access before declaration? |
|-------------|----------|-------------|-------------------------------|
| `var` | ✅ Yes | ✅ `undefined` | ✅ Yes (but value is undefined) |
| `let` | ✅ Yes | ❌ No (TDZ) | ❌ No |
| `const` | ✅ Yes | ❌ No (TDZ) | ❌ No |
| `function` | ✅ Yes | ✅ Fully | ✅ Yes |

**TDZ (Temporal Dead Zone)**: The zone between "hoisted" and "initialized" where you CANNOT access the variable.

```javascript
{
  // TDZ starts here for 'x'
  console.log(x);   // ❌ ReferenceError
  let x = 5;        // TDZ ends here
  console.log(x);   // ✅ 5
}
```

### 10. Identifiers in Objects (Property Names)

Object keys follow slightly different rules:

```javascript
// Normal property — follows identifier rules
let obj = {
  firstName: "John",   // ✅ valid identifier
  "last-name": "Doe"   // ✅ special: quotes allow hyphens!
};

console.log(obj.firstName);  // ✅ "John"
console.log(obj["last-name"]); // ✅ Must use bracket notation
```

| Property Style | Allowed characters | Access method |
|---------------|-------------------|---------------|
| Without quotes | Identifier rules only | `obj.prop` or `obj["prop"]` |
| With quotes | ANY characters | `obj["any-thing!"]` only |
| Computed `[expr]` | Dynamic (e.g., variables) | `obj[key]` |

### 11. Destructuring Creates Identifiers

```javascript
const person = { firstName: "John", age: 30 };

// These create identifiers firstName and age
const { firstName, age } = person;

console.log(firstName); // "John"
console.log(age);       // 30
```

The identifiers `firstName` and `age` follow ALL the same rules.

### 12. Good vs Bad Identifiers (Best Practices)

| ✅ Good Identifier | ❌ Bad Identifier | Why |
|--------------------|--------------------|-----|
| `userAge` | `uA` | Too short, unclear |
| `totalPrice` | `tp` | What is tp? |
| `isLoggedIn` | `flag` | What flag? |
| `getUserData` | `doSomething` | Vague |
| `MAX_SIZE` | `maxsize` | Hard to read |
| `firstName` | `first_name` | camelCase is JS standard |
| `usersList` | `usersListArrayAndStuff` | Too long |

### 13. Common Identifier Mistakes Beginners Make

```javascript
// ❌ Mistake 1: Using reserved keywords
let if = 5;             // SyntaxError
let return = "hello";   // SyntaxError

// ❌ Mistake 2: Starting with number
let 1stPlace = "gold";  // SyntaxError

// ❌ Mistake 3: Spaces in identifier
let my name = "John";   // SyntaxError

// ❌ Mistake 4: Hyphens
let user-name = "John"; // SyntaxError (JS sees subtraction)

// ❌ Mistake 5: Case confusion
let name = "John";
console.log(Name);      // ReferenceError (capital N!)

// ❌ Mistake 6: Using dots
let first.name = "John"; // SyntaxError

// ✅ Correct versions
let ifCondition = 5;
let returnValue = "hello";
let firstPlace = "gold";
let myName = "John";
let userName = "John";
let firstName = "John";
```

---

## Final Comparison Table

| Aspect | Part 1 Rules | Part 2 Concepts |
|--------|-------------|-----------------|
| Characters | Letters, digits, `_`, `$` | Plus Unicode (avoid) |
| Start char | Cannot be digit | Same |
| Case | Case-sensitive | Plus scope/shadowing |
| Keywords | Cannot use | Same |
| Hoisting | — | `var` vs `let`/`const` differ |
| Objects | — | Property identifiers can use quotes |
| Destructuring | — | Creates identifiers too |

> **Bottom line**: Identifiers are names. They must follow strict syntax rules (Part 1) but also behave differently based on scope, hoisting, and context (Part 2). Stick to camelCase for variables/functions and PascalCase for classes, and you'll be fine!
