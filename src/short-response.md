# Mod 1 Assessment - Short Response Section

Write your responses directly in this file. Follow markdown formatting guidelines.

---

## Section 1: Short Response

### Question 1

This code throws a ReferenceError because currentStatus is declared with let inside each if/else block, so the variable only exists inside those blocks and disappears once the block ends. When the function reaches console.log(currentStatus), the variable is out of scope, so JavaScript cannot find it and throws the error. To fix this, you should declare currentStatus once at the top of the function so it is in the same scope as the console.log, and then assign a value to it inside the if/else. That way, the variable exists throughout the function and no error occurs.

### Question 2

The code logs "Michael Jordan" because both bestPlayer and theGOAT point to the exact same object in memory. When you write let theGOAT = bestPlayer, you are not creating a new object; you’re just copying the reference, meaning both variables share one object. So when you later change bestPlayer.name, you’re modifying that single shared object, and theGOAT.name sees the updated value. Objects in JavaScript behave this way because they are stored and assigned by reference, not by value.

### Question 3

The following code will log "Paul is the hardest working person in the room," and then "Laisha is also the hardest working person in the room." The reason for this is that we first have to understand scopes in JavaScript. When it comes to JavaScript, when a variable is being declared inside a function, it is called a block scope and it can only be referenced inside that function, on the other hand when a variable is being declared outside of a function is called a global scope, meaning it can be referenced anywhere inside that file whether its inside or outside of a function. One other thing is, even if two variables are declared using the same exact name, as long as one is in the global scope and the other in block scope, they are considered different variables. With this knowledge that we now know in the block of code given, we have a global scope variable 'theHustler' being declared and set to the value of 'Laisha'. Then, we have a function shoutOut() that will be used to shout out somebody. In this the function a block scope variable is being declared, which has the exact name as the global scope, and this one is set to the value of 'Paul'. Inside the function, we have a console.log that will log a statement using string interpolation to reference the block scope variable 'Paul' and log a sentence. now outside the function, we have the shoutout() function being invoked which will output the sentence that is setup inside the function that reference paul as the hardest working person in the room and in a new line we have another colsole log but since this console.log is outside the function it will not reference the variable inside the function, instead it will reference the one outside of it which has the value of 'Laisha'.

In a few paragraphs, give a brief lesson on the topic of rest parameters (look them up if you're not familiar!)

In your lesson, be sure to cover the following:

What is the purpose of "rest parameters"?
How do we turn a parameter into a rest parameter and use them in functions?
Illustrate the use of rest parameters by writing a function called sum that takes any number of integers as arguments and returns their sum.

### Question 4

The rest parameter in JavaScript is a way to allow a function to accept an indefinite number of arguments. Normally, when you define a function, you declare specific parameters to tell JavaScript how many inputs the function expects. However, sometimes you don’t know in advance how many arguments a user might pass in. That’s where the rest parameter comes in.

To use a rest parameter, you place three dots ... before the parameter name in the function definition. This collects all remaining arguments passed to the function into a single array, which you can then use inside your function. Essentially, it lets you write more flexible functions that can handle any number of inputs.

```js
const sum = (...numbers) => {
  let total = 0;
  for (let num of numbers) {
    total += num;
  }
  return total;
};

console.log(sum(1, 2, 3)); // 6
console.log(sum(10, 20, 30, 40)); // 100
```

You can call the function by listing any number of arguments inside the parentheses. The rest parameter will automatically collect all of them into an array.

- The function receives the numbers 1, 2, 3, 4.
- Inside the function, numbers is [1, 2, 3, 4].
- The function calculates the sum and returns 10.

### Question 5

In JavaScript, scope refers to the area of your code where a variable is accessible. Variables can have global scope, meaning they are accessible anywhere in your code, or local scope, meaning they are only accessible within the function or block where they are defined. Scope helps keep variables organized and prevents accidental conflicts between different parts of your program. You can think of scope like rooms in a house. A global variable is like a living room that anyone in the house can see and use it. A local variable is like a bedroom; only people inside that room can access it. Trying to use a bedroom’s items from the living room won’t work, just like trying to access a local variable from outside its function.

```js
let globalVariable = "I am global!";

const myFunction = () => {
  let localVariable = "I am local!";
  console.log(globalVariable); // accessible here
  console.log(localVariable); // accessible here
};

myFunction();

console.log(globalVariable); // accessible here
console.log(localVariable); //  Error: localVariable is not defined
```

In this example, globalVariable is declared outside the function, so it has global scope and can be accessed both inside and outside myFunction. The variable localVariable is declared inside the arrow function, giving it local scope. It can only be used inside myFunction. Trying to access localVariable outside the function results in an error because it doesn’t exist in that scope. This demonstrates how scope controls where variables are available and prevents unwanted access from other parts of the code.

### Question 6

Modules are separate files that each handle their own task, allowing you to break your program into smaller and more organized pieces. They make your code cleaner, easier to maintain, and easier to reuse. In Node.js, you can create a module by writing a function in one file and exporting it with module.exports, then importing it in another file using require(). This lets one file use code that was written in a different file, helping keep your project structured and easy to work with.

```js
// In a file called math.js, you might write a function and export it:
function add(a, b) {
  return a + b;
}

module.exports = add;

// Then, in another file called app.js, you can import and use that function:
const add = require("./mathTools");

console.log(add(3, 4));
```

In this example, module.exports makes the add function available to other files, and require('./math') brings that function into app.js so it can be used.

```js
const removeLastPurely = (arr) => {
  const arr = [...arr];
  arrCopy.pop();
  return arrCopy;
};

const fruits = ["apple", "banana", "cherry", "date"];
const fruitsMinusOne = removeLastFrom(fruits);
```

After running the removeLastPurely function, the original array fruits stays the same, holding ['apple', 'banana', 'cherry', 'date'], while the new array fruitsMinusOne contains ['apple', 'banana', 'cherry'] with the last item removed. This happens because the function makes a copy of the array before changing it. The spread operator [...arr] creates a new array with the same items, and then the pop method removes the last item from that new array. This way, the original array is not changed at all, and the function only affects its own copy.
Making a copy of the array is important for keeping the function pure. A pure function doesn’t change anything outside itself and always gives the same result when you give it the same input. If we removed the last item directly from the original array, other parts of the program that use that array could be affected, which could cause bugs. By working with a copy, the function avoids changing anything else and is safer to use.
Avoiding changes to the original array is helpful because it makes the code more predictable. Pure functions are easier to understand, test, and reuse since they don’t depend on or affect anything outside of themselves. By keeping the input array the same, we can be sure that calling the function won’t break other parts of the program that need the original data.

### Question 7

## Representing a Single Item

For a single item in a shopping cart, the best data type is an object. Each item has multiple properties, such as its name, price, and quantity, and an object allows us to store all of this information together in a structured way.Using an object makes it easy to access or update any property of the item, such as changing the quantity or checking the price. For example, an item might look like this:

```js
{
  name: 'Wireless Mouse',
  price: 25.99,
  quantity: 2
}

```

## Representing the Entire Shopping Cart

To hold all the items in a shopping cart, we can use an array of objects. Arrays keep things in order, so we can go through all the items to get the total, change how many we have, or remove some. Each object in the array is one item.

```js
const shoppingCart = [
  { name: "Wireless Mouse", price: 25.99, quantity: 2 },
  { name: "USB-C Cable", price: 9.99, quantity: 3 },
  { name: "Laptop Stand", price: 45.5, quantity: 1 },
];
```

### In this example:

- The shopping cart is an array that holds three items.
- Each item is an object with properties for name, price, and quantity.
- This structure allows the program to loop through the cart, calculate the total cost, adjust quantities, or remove items easily.

### Question 8
