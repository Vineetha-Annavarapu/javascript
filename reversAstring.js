// Function to reverse a string
function reverseString(str) {
  return str.split("").reverse().join("");
}

// Example usage
let input = "Vtech";
let reversed = reverseString(input);

console.log("Original String: " + input);
console.log("Reversed String: " + reversed);