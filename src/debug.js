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
                                     //message should be declared outside the if else scop using a let keyword but inside the function block scope to be accessed by each condition
  // if (temp < 30) { 
  //   const msg = 'Pretty chilly.'; // message is being declared with a const keyword so it cant be reasigned based on the temperature
  // } else if (temp < 70) {
  //   const msg = 'Not bad.';
  // } else if (temp < 100) {
  //   const msg = 'On the hot side.';
  // } else {
  //   const msg = 'I will die of heat.';
  // }
  // console.log(msg);
  // console.log("And that's how I feel about the temp!");
  // return msg;
  /* Fixed version */
         let msg = ""                             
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
   // for (let i = 0; i < arr.length; i++) {
  //   arr[i] = arr[i] * 2;
  // }
  // return arr;
  /* Fixed version */

  const newArr = [] //create an empty array to store new array coppied from original
  for (let i = 0; i < arr.length; i++) {
   newArr.push(arr[i] * 2);  // delete arr[i] assignment and push whatever i is currently and doubled to the newArray using the push method
  }
  return newArr;   // return the newArray
};

// ============================================
// Question 3: sumArray
// ============================================
// This function should take in an array of numbers and return the sum of all the numbers

const sumArray = (nums) => {
  let sum = 0;
  // for (let i = 1; i < nums; i++) { //loop starts at the second index of the array so the first number is skipped. Start at 0 instead.
  //   sum += nums[i];                 // loop doesnt go through the whole length of the array. fixed by adding .length to the condition
  // }
  // return sum;
  /* Fixed version */
  
  // Start at index 0 so the first number is included.
  // Use nums.length to make sure the loop goes through the whole array.
  // Add each element to 'sum' to get the total.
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
