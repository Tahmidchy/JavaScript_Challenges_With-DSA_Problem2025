// TODO: Now we are testing the Switch statement. We will create a variable called `day` and assign it a value of 3. Then, we will use a switch statement to check the value of `day` and print the corresponding day of the week. If the value of `day` is not between 1 and 7, we will print "Invalid day".

// Solution:

const role =  "moderator";

switch (role) {
    case "admin":
        console.log("You have full access");
        break;
    case "moderator":
        console.log("You can moderate content");
        break;
    case "user":
        console.log("You can view content");
        break;
    default:
        console.log("Invalid role");
}