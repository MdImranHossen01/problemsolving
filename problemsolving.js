// 1. Array Filtering and Mapping
// Goal: Filter out females and map the remaining to names. Concept: Method Chaining (filter returns an array, so you can immediately call map on it).


const people = [
  { name: "Imran", age: 25, gender: "male" },
  { name: "Sarah", age: 22, gender: "female" },
  { name: "Alex", age: 30, gender: "male" },
  { name: "Emily", age: 28, gender: "female" }
];

const maleNames = people
  .filter(person => person.gender !== "female")
  .map(person => person.name);

console.log(maleNames); 
// 2. Object Manipulation
// Goal: Extract only book titles. Concept: map() is used to transform an array of objects into an array of strings.


const books = [
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925 },
  { title: "1984", author: "George Orwell", year: 1949 },
  { title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960 }
];

const getBookTitles = (booksArr) => {
  return booksArr.map(book => book.title);
};

console.log(getBookTitles(books)); 
// 3. Function Composition
// Goal: Square -> Double -> Add 5. Concept: Passing the result of one function as the argument to the next.


const square = (num) => num * num;
const double = (num) => num * 2;
const addFive = (num) => num + 5;

const composedFunction = (num) => {
  return addFive(double(square(num)));
};

// Example: Input 3 -> Square(9) -> Double(18) -> Add 5(23)
console.log(composedFunction(3)); 

// 4. Sorting Objects
// Goal: Sort cars by year (Ascending: Oldest to Newest). Concept: The sort() method modifies the array in place. a - b sorts ascending.


const cars = [
  { make: "Toyota", model: "Corolla", year: 2015 },
  { make: "Honda", model: "Civic", year: 2010 },
  { make: "Ford", model: "Mustang", year: 2020 }
];

const sortCarsByYear = (carsArr) => {
  return carsArr.sort((a, b) => a.year - b.year);
};

console.log(sortCarsByYear(cars));

// 5. Find and Modify
// Goal: Find a specific person and update their age. Concept: find() returns the reference to the object. Modifying it changes the original array.


const users = [
  { name: "John", age: 25 },
  { name: "Jane", age: 30 }
];

const updateAge = (name, newAge) => {
  const person = users.find(user => user.name === name);
  if (person) {
    person.age = newAge;
  }
};

updateAge("John", 26);
console.log(users);
// Output: [ { name: 'John', age: 26 }, { name: 'Jane', age: 30 } ]
// 6. Array Reduction
// Goal: Sum of only even numbers. Concept: Using reduce with conditional logic inside the callback.


const numbers = [1, 2, 3, 4, 5, 6];

const sumEven = numbers.reduce((accumulator, current) => {
  if (current % 2 === 0) {
    return accumulator + current;
  }
  return accumulator;
}, 0);

console.log(sumEven); 
// Output: 12 (2 + 4 + 6)
// 7. Leap Year Checker
// Goal: Logic to check for leap years. Logic: Divisible by 4 AND (NOT divisible by 100 OR divisible by 400).


const isLeapYear = (year) => {
  if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
    return `${year} is a Happy New Year (Leap Year)!`;
  } else {
    return `${year} is not a leap year.`;
  }
};

console.log(isLeapYear(2024)); // Output: Leap Year
console.log(isLeapYear(2023)); // Output: Not a leap year
// 8. Unique Values
// Goal: Remove duplicates from an array. Concept: The Set object stores only unique values. We spread ... it back into an array.


const numbersWithDuplicates = [1, 2, 2, 3, 4, 4, 5];

const getUniqueNumbers = (arr) => {
  return [...new Set(arr)];
};

console.log(getUniqueNumbers(numbersWithDuplicates));
// Output: [ 1, 2, 3, 4, 5 ]
// 9. Advanced Sorting
// Goal: Sort by average grade (Descending: Highest to Lowest). Concept: Calculate average inside the sort comparison function.


const students = [
  { name: "Student A", grades: [80, 90, 70] }, // Avg: 80
  { name: "Student B", grades: [90, 95, 100] }, // Avg: 95
  { name: "Student C", grades: [60, 50, 70] }   // Avg: 60
];

const sortByAverage = (studentsArr) => {
  return studentsArr.sort((a, b) => {
    const avgA = a.grades.reduce((sum, g) => sum + g, 0) / a.grades.length;
    const avgB = b.grades.reduce((sum, g) => sum + g, 0) / b.grades.length;
    return avgB - avgA; // Descending order
  });
};

console.log(sortByAverage(students));
// Output: Student B (Top), Student A, Student C (Bottom)
// 10. Functional Programming - Reduce
// Goal: Calculate total cart value (quantity * price). Concept: Use reduce to accumulate a total based on object properties.



const cart = [
  { product: "Laptop", price: 1000, quantity: 1 },
  { product: "Mouse", price: 20, quantity: 2 },
  { product: "Keyboard", price: 50, quantity: 1 }
];

const calculateTotal = (cartArr) => {
  return cartArr.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);
};

console.log(calculateTotal(cart));
// Output: 1090 (1000 + 40 + 50)