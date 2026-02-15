// 1. Check The Number Is Even or Odd
function EvenOrOdd(number) {
  if (number % 2 === 0) {
    return "Number is Even";
  } else {
    return "Number is Odd";
  }
}
console.log(EvenOrOdd(5)); // Example
console.log(EvenOrOdd(10)); // Example

// 2. Fizz Buzz Game
for (let i = 1; i <= 100; i++) {
  if (i % 3 == 0 && i % 5 == 0) console.log("FizzBuzz");
  else if (i % 3 == 0) console.log("Fizz");
  else if (i % 5 == 0) console.log("Buzz");
  else console.log(i);
}

// 3. Compute Circle Area and Circumference
function AreaAndCircumference(radius) {
  if (radius <= 0) {
    console.log("Radius must be a positive number.");
    return;
  }
  const area = Math.PI * radius * radius;
  const circumference = 2 * Math.PI * radius;
  console.log(`Area: ${area}`);
  console.log(`Circumference: ${circumference}`);
}

console.log(AreaAndCircumference(5)); // Example
console.log(AreaAndCircumference(-3)); // Example with invalid input

// 4.check two given numbers and return true if one of the number is 50 or if their sum is 50.
function checkNumbers(num1, num2) {
  if (num1 === 50 || num2 === 50 || num1 + num2 === 50) {
    return true;
  } else {
    return false;
  }
}
console.log(checkNumbers(50, 30)); // Example
console.log(checkNumbers(20, 30)); // Example
console.log(checkNumbers(10, 25)); // Example 

// 5. Check from two given integers, whether one is positive and another one is negative.
function checkPositiveNegative(num1, num2) {
  if(!Number.isInteger(num1) || !Number.isInteger(num2)) {
    console.log("Both inputs must be integers.");
    return;
  } else {
    if ((num1 > 0 && num2 < 0) || (num1 < 0 && num2 > 0)) {
      return true;
    } else {
      return false;
    }
  }
}
console.log(checkPositiveNegative(5, -3)); // Example
console.log(checkPositiveNegative(-5, 3)); // Example
console.log(checkPositiveNegative(5, 3)); // Example
console.log(checkPositiveNegative(-5, -3)); // Example
console.log(checkPositiveNegative(5.5, -3)); // Example with invalid input

// 6. Check whether a given positive number is a multiple of 5 or a multiple of 8.
function checkMultiple(num) {
  if (num <= 0) {
    console.log("Please enter a positive number.");
    return;
  }

  if (num % 5 === 0) {
    console.log(`${num} is a multiple of 5.`);
  } else if (num % 8 === 0) {
    console.log(`${num} is a multiple of 8.`);
  } 
}

checkMultiple(10); // Example
checkMultiple(16); // Example
checkMultiple(-5); // Example with invalid input

// 7. Find the largest of three given integers
function findLargest(num1, num2, num3) {
  if (!Number.isInteger(num1) || !Number.isInteger(num2) || !Number.isInteger(num3)) {
    console.log("All inputs must be integers.");
    return;
  }
  const largest = Math.max(num1, num2, num3);
  console.log(`The largest number is: ${largest}`);
}

findLargest(10, 20, 15); // Example
findLargest(-5, -10, -3); // Example
findLargest(5.5, 10, 15); // Example with invalid input