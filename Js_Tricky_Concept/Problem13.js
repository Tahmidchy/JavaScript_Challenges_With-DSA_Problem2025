/*
TODO: Problem -13: With কি ? এইটা কি কাজ করে ?
*/

// Answer: 
// The `with` statement in JavaScript is used to extend the scope chain for a statement. It allows you to write code that can access properties of an object without having to repeatedly reference the object itself. However, it is generally discouraged to use `with` because it can lead to confusing code and potential performance issues.

/*
TODO: Problem-14: eval() কি ? এইটা কি কাজ করে ?
*/

// Answer:
// The `eval()` function in JavaScript evaluates a string of JavaScript code and executes it. It can be used to dynamically execute code, but it is generally discouraged due to security risks and performance issues. Using `eval()` can make your code vulnerable to injection attacks if the input is not properly sanitized.