/*
TODO: Problem-16: Now we are testing IIFE (Immediately Invoked Function Expression) with parameters. An IIFE is a function that runs as soon as it is defined. It is a design pattern which is also known as a Self-Executing Anonymous Function and contains two major parts. The first is the anonymous function with lexical scope enclosed within the Grouping Operator (). This prevents accessing variables within the IIFE idiom as well as polluting the global scope. The second part creates the immediately invoked function expression () through which the JavaScript engine will directly interpret the function.
*/

// Solution:

(function(){
    const script = document.createElement("script");
    script.src = 'https://code.jquery.com/jquery-3.6.0.min.js';
    script.onload = function() {
        console.log(`jQuery is loaded`);
    };
    document.head.appendChild(script);
})();