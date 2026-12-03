/*
TODO: Problem-4: Create a variable named `mobile` that stores a brand name. Use a `switch` statement based on this brand to log the country of origin to the console: if the brand is Apple, log 'USA'; if Samsung, log 'South Korea'; if Xiaomi, log 'China'; and for any other brand, log 'unknown source'.
*/

// Solution:

let mobile = 'Samsung'; // You can change this value to test different brands

switch (mobile) {
    case 'Apple':
        console.log('USA');
        break;
    case 'Samsung':
        console.log('South Korea');
        break;
    case 'Xiaomi':
        console.log('China');
        break;
    default:
        console.log('unknown source');
        break;
}