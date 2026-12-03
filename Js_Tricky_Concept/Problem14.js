/*
TODO: Problem-14: Now we are testing JavaScript toFixed() method. This method formats a number using fixed-point notation.
*/

// Solution:

const first = 0.1;
const second = 0.2;
if((first + second).toFixed(1) === (0.3).toFixed(1)) {
    console.log(`They are same`);
} else {
    console.log(`They are not same`);
}