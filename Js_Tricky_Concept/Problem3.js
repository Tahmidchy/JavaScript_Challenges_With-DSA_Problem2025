/*
TODO: Problem-3: Create a variable named `name` and assign the value "John" to it. Then, use a `do...while` loop; inside the loop, append 'n' to the `name` string in each iteration. The loop condition should check whether the length of `name` is less than 10; if it is, the loop will continue to execute.
*/

// Solution:

let name = "John";

do {
    name += 'n';
    console.log(name);
} while(name.length < 10);