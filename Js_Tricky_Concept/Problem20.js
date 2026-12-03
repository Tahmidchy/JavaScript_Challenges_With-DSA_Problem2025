/*
TODO: Problem-20: Create an IIFE that takes a temperature parameter and converts it from Kelvin to Celsius (using the formula: Celsius = Kelvin - 273.15), then print the converted value.
*/

// Answer:
(function(kelvin) {
    const celsius = kelvin - 273.15;
    console.log(`The temperature in Celsius is: ${celsius.toFixed(2)}°C`);
})(300);