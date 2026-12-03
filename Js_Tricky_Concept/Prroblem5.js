/*
TODO:Problem-5: There will be a variable named `browser`, which can hold values ​​like 'Chrome', 'Brave', 'Safari', or something else. It should log "Best for developers" if the value is 'Chrome', "Privacy-focused" if it is 'Brave', and "Apple users' choice" if it is 'Safari'. For any other value, it should display "Unsupported browser". Implement this first using `if-else` statements, and then using a `switch` statement.
*/

// Solution:

// Using if-else statements
let browser = 'Brave'; // You can change this value to test different browsers

if (browser === 'Chrome') {
    console.log('Best for developers');
}
else if (browser === 'Brave') {
    console.log('Privacy-focused');
}
else if (browser === 'Safari') {
    console.log("Apple users' choice");
}
else {
    console.log('Unsupported browser');
}

// Using switch statement
switch (browser) {
    case 'Chrome':  
        console.log('Best for developers');
        break;
    case 'Brave':
        console.log('Privacy-focused');
        break;
    case 'Safari':
        console.log("Apple users' choice");
        break;
    default:
        console.log('Unsupported browser');
        break;
}