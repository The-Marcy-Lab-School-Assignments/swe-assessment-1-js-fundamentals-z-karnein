/*
  Fix the bugs in the following functions!

  Read the comments to understand what each function should do.
  Run the tests to see what's failing.
  Fix the code to make all tests pass.
*/

// ============================================
// Question 1: fixVariables
// ============================================
// This function should print and return a message based on temperature

const fixVariables = (temp) => {
  // Bugs:
  // 1. msg was declared inside each if/else block, so it was out of scope for console.log(msg)
  // 2. msg was declared with const, preventing reassignment in different branches
  // 3. console.log(msg) threw ReferenceError because msg didn't exist in outer scope

  // Fixed: declare msg once in function scope so all branches can assign to it
  let msg = "";

  if (temp < 30) { 
    msg = 'Pretty chilly.';
  } else if (temp < 70) {
    msg = 'Not bad.';
  } else if (temp < 100) {
    msg = 'On the hot side.';
  } else {
    msg = 'I will die of heat.';
  }

  console.log(msg);
  console.log("And that's how I feel about the temp!");
  return msg;
};

// ============================================
// Question 2: doubleAllItemsPurely
// ============================================
// This function should return a NEW array with all values doubled
// It should NOT mutate the original array

const doubleAllItemsPurely = (arr) => {
  // Bugs:
  // 1. The original array was being mutated with arr[i] = arr[i] * 2
  // 2. The function returned the original array, breaking purity
  // 3. No new array was created, which is required for a pure function

  // Fixed: create a new array and push doubled values
  const newArr = [];
  for (let i = 0; i < arr.length; i++) {
    newArr.push(arr[i] * 2);
  }
  return newArr;
};

// ============================================
// Question 3: sumArray
// ============================================
// This function should take in an array of numbers and return the sum of all the numbers

const sumArray = (nums) => {
  // Bugs:
  // 1. Loop started at index 1, skipping the first element
  // 2. Loop condition used 'i < nums' instead of 'i < nums.length'
  // 3. Loop did not correctly sum all elements due to the above two issues

  // Fixed: loop from index 0 and use nums.length
  let sum = 0;
  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];
  }
  return sum;
};

// ============================================
// Exports
// ============================================

module.exports = {
  fixVariables,
  doubleAllItemsPurely,
  sumArray,
};
