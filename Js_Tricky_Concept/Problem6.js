/*
TODO: Problem-6: Create a variable named `paymentMethod`, which can hold values ​​like 'cash', 'credit', 'debit', or anything else. Based on the `paymentMethod`, log a message to the console: if it's 'cash', display "Pay with cash"; if 'credit', display "Pay with card"; if 'debit', display "Pay with debit card"; and for any other value, display "Invalid payment method". Implement this using a `switch` statement.
*/

// Solution:

let paymentMethod = 'credit'; // You can change this value to test different payment methods

switch (paymentMethod) {
    case 'cash':
        console.log('Pay with cash');   
        break;
    case 'credit':
        console.log('Pay with card');
        break;
    case 'debit':
        console.log('Pay with debit card');
        break;
    default:
        console.log('Invalid payment method');
        break;
}