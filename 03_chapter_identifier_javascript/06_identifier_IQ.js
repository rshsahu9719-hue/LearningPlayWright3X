//==============================================================================
// javascript Identifier Rules - IQ
//==============================================================================

let validName = "starting with a letter"; // valid identifier
let _validName = "starting with an underscore"; // valid identifier
let $validName = "starting with a dollar sign"; // valid identifier


let item1 = "starting with a letter and followed by a number"; // valid identifier
let _item1 = "starting with an underscore and followed by a number"; // valid identifier
let $item1 = "starting with a dollar sign and followed by a number"; // valid identifier
let a1_b2 = "starting with a letter and followed by a number and underscore"; // valid identifier

//invalid identifiers

let 1invalidName = "starting with a number"; // invalid identifier
let invalid-Name = "starting with a hyphen"; // invalid identifier
let invalid Name = "starting with a space"; // invalid identifier


//keywords in JavaScript (reserved words that cannot be used as identifiers):

let class = "class"; // invalid identifier(reserved word)
let function = "function"; // invalid identifier (reserved word)
let return = "return"; // invalid identifier (reserved word)
let Function = "Function"; // valid identifier (not a reserved word)


// invalid identifiers with special characters

let my-name = "my-name"; // invalid identifier (contains hyphen)
let my name = "my name"; // invalid identifier (contains space)
let my@name = "my@name"; // invalid identifier (contains special character @)
let my#name = "my#name"; // invalid identifier (contains special character #)
let my!name = "my!name"; // invalid identifier (contains special character !)
