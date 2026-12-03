/*
TODO: Problem-7: There will be a variable called 'membership' which can hold values ​​like 'free', 'silver', 'gold', or 'platinum'. Based on this membership, you will determine the user's permissions—for example: 'free' allows "limited content access," 'silver' allows "access to most content," 'gold' allows "access to premium content," and 'platinum' grants "full access." You should implement this using simple 'if-else' statements.
*/

// Solution:

let membership = 'gold'; // You can change this value to test different memberships

if (membership === 'free') {
    console.log('limited content access');
}
else if (membership === 'silver') {
    console.log('access to most content');
}
else if (membership === 'gold') {
    console.log('access to premium content');
}
else if (membership === 'platinum') {
    console.log('full access');
}
else {
    console.log('Invalid membership type');
}