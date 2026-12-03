/*
TODO: Problem-11: Now we are testing the eval function in Javascript. Create a variable named `number` and assign it a numeric value. Use the `eval` function to evaluate a string expression that multiplies the `number` by 2 and logs the result to the console.
*/

// Solution:

let user = 'regular dude'; // You can change this value to test different user types
const userInput = "uder = 'Hacker!'"; // This is a string that will be evaluated using eval

eval(userInput); // This will evaluate the string expression and change the value of `user` to 'Hacker!'
console.log(user); // This will log the updated value of `user` to the console