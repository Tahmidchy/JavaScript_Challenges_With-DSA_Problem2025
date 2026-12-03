/*
TODO: Problem-6: There will be a variable named 'grade', which can have a value of A, B, C, D, or F. Based on this grade, the user will be shown a result: 'Excellent' for A, 'Good' for B, 'Average' for C, 'Poor' for D, and 'Fail' for F.
*/

// Solution:

let grade = 'B'; // You can change this value to test different grades

switch (grade) {
    case 'A':
        console.log('Excellent');
        break;
    case 'B':
        console.log('Good');
        break;
    case 'C':
        console.log('Average');
        break;
    case 'D':
        console.log('Poor');
        break;
    case 'F':
        console.log('Fail');
        break;
    default:
        console.log('Invalid grade');
        break;
}