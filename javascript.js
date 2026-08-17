// Arrow function
const divide = (a, b) => {

    // Create a Promise statement
    return new Promise((resolve, reject) => {

        // Check if second number is zero
        if (b === 0) {
            reject("Division by zero is not allowed.");
        } 
        else {
            
            let result = a / b;

            // Return the result
            resolve(result);
        }
    });
};


// Test Case 1
divide(10, 2)
    .then(result => console.log("Result:", result))
    .catch(error => console.log("Error:", error));


// Test Case 2
divide(20, 4)
    .then(result => console.log("Result:", result))
    .catch(error => console.log("Error:", error));


// Test Case 3
divide(15, 3)
    .then(result => console.log("Result:", result))
    .catch(error => console.log("Error:", error));


// Test Case 4
divide(10, 0)
    .then(result => console.log("Result:", result))
    .catch(error => console.log("Error:", error));


// Test Case 5
divide(100, 5)
    .then(result => console.log("Result:", result))
    .catch(error => console.log("Error:", error));