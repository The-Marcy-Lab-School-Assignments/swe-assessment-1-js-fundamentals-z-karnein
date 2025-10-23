/*
  Write your functions here!

  Each function should:
  - Be exported so tests can use it
  - Follow the exact specifications
  - Pass all test cases
  - Use descriptive variable names
  - Have no linting errors
*/

// ============================================
// Question 1: petJudger
// ============================================

/*
// If the petBreed is 'dog' print: I love dogs! (name) is so cute!
// If the petBreed is 'cat' print: I love cats! (name) is so cute!
// If the petBreed is 'turtle' print: Who doesn't love a good turtle? (name) is the tops.
// If the petBreed is 'snake' print: Not a fan, please take (name) and leave.
All other values of petBreed print: What an...interesting pet.
*/
const petJudger = (petBreed, petName) => {
  // Your code here
  let message = ""
  if (!petBreed  || !petName ){
    console.log("Missing information. Please provide a valid pet.");
    return;
  }
 
  if (petBreed === "dog") {
    console.log(`I love dogs! ${petName} is so cute!`);
  } else if (petBreed === "cat") {
    console.log(`I love cats! ${petName} is so cute!`);
  } else if (petBreed === "turtle") {
    console.log(`Who doesn't love a good turtle? ${petName} is the tops.`);
  } else if (petBreed === "snake") {
    console.log(`Not a fan, please take ${petName} and leave.`);
  } else {
    console.log("What an...interesting pet.");
  }
};

// console.log(petJudger('dog', 'frida'))
//  console.log(petJudger('panda', 'joe'))
//  console.log(petJudger('panda'))

// ============================================
// Question 2: loopFromOneUpToAnother
// ============================================

const loopFromOneUpToAnother = (firstNum, secondNum) => {
  // Your code here
  
  for (let i = firstNum; i < secondNum; i++){
    console.log(i)

  }

};


// ============================================
// Question 3: shoutEveryLetterForLoop
// ============================================

const shoutEveryLetterForLoop = (str) => {
    
  for (let i = 0; i < str.length; i++){
      console.log(`${str[i].toUpperCase()}!`)
  }
  // Your code here
  
  
};


// ============================================
// Question 4: letterCaseCounts
// ============================================

const letterCaseCounts = (str) => {
  const obj = {uppercase:0, lowercase: 0, neither:0
   }

  // Your code here
  for (let i = 0; i < str.length; i++) {
    const isUppercased = str[i] === str[i].toUpperCase();
    const isLowercased = str[i] === str[i].toLowerCase();

    if (isUppercased && /[A-Z]/.test(str[i])) {
      obj.uppercase++;
    } else if (isLowercased && /[a-z]/.test(str[i])) {
      obj.lowercase++;
    } else {
      obj.neither++;
    }
  }

  return obj;
}


// ============================================
// Question 5: getNamesOfGreedyGnomes
// ============================================

const getNamesOfGreedyGnomes = (gnomes) => {
  // Your code here

  let greedyGnomes = []
  for (let gnome of gnomes){
    if(gnome.stolenDecorations.length > 1) {
     greedyGnomes.push(gnome.name)
  } 
  }
  
  return greedyGnomes;
};


 


// ============================================
// Exports
// ============================================

module.exports = {
  petJudger,
  loopFromOneUpToAnother,
  shoutEveryLetterForLoop,
  letterCaseCounts,
  getNamesOfGreedyGnomes,
};
