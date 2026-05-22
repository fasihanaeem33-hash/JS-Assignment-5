// ================= Higher Order Functions =================

// map()

let numbers = [1,2,3,4];

let doubled = numbers.map(num => num * 2);

console.log("Original:", numbers);
console.log("Doubled:", doubled);


// filter()

let nums = [1,2,3,4,5,6];

let even = nums.filter(num => num % 2 === 0);

console.log("Even Numbers:", even);


// forEach()

let fruits = ["Apple","Banana","Mango"];

fruits.forEach(fruit => {
  console.log(fruit);
});


// find()

let arr = [10,20,30,40];

let found = arr.find(num => num > 25);

console.log("First Number Greater Than 25:", found);


// reduce()

let values = [1,2,3,4];

let sum = values.reduce((total,num) => total + num,0);

console.log("Sum:", sum);


// findLastIndex()

let data = [1,2,3,2,4,2];

let index = data.findLastIndex(num => num === 2);

console.log("Last Index of 2:", index);


// ================= Callback Function =================

function greet(name) {
  return "Hello " + name;
}

function processUser(callback) {
  console.log(callback("Ali"));
}

processUser(greet);


// ================= Function as Parameter =================

function calculator(a, b, operation) {
  return operation(a, b);
}

function add(x, y) {
  return x + y;
}

console.log(calculator(5, 3, add));


// ================= map() Practice =================

// Double numbers

let nums1 = [1,2,3,4];

let doubleNums = nums1.map(num => num * 2);

console.log(doubleNums);


// Uppercase names

let names = ["ali", "ahmed", "sara"];

let upperNames = names.map(name => name.toUpperCase());

console.log(upperNames);


// Add 10 in prices

let prices = [100,200,300];

let updatedPrices = prices.map(price => price + 10);

console.log(updatedPrices);


// Add Mr.

let students1 = ["Ali","Ahmed","Usman"];

let mrStudents = students1.map(name => "Mr. " + name);

console.log(mrStudents);


// Square numbers

let squareNumbers = [1,2,3,4];

let squares = squareNumbers.map(num => num * num);

console.log(squares);


// ================= filter() Practice =================

// Even numbers

let evenNums = [1,2,3,4,5,6];

let evenResult = evenNums.filter(num => num % 2 === 0);

console.log(evenResult);


// Names length > 5

let names2 = ["Ali","Ahmed","Mustafa","Hassan"];

let longNames = names2.filter(name => name.length > 5);

console.log(longNames);


// Prices greater than 100

let prices2 = [50,120,300,80];

let expensivePrices = prices2.filter(price => price > 100);

console.log(expensivePrices);


// Passed students

let students2 = [
  {name:"Ali", pass:true},
  {name:"Ahmed", pass:false}
];

let passedStudents = students2.filter(student => student.pass);

console.log(passedStudents);


// Negative numbers

let negativeNums = [-5,2,-1,8];

let negatives = negativeNums.filter(num => num < 0);

console.log(negatives);


// ================= forEach() Practice =================

// Print all elements

let allNums = [1,2,3,4];

allNums.forEach(num => {
  console.log(num);
});


// Fruits numbering

let fruits2 = ["Apple","Banana","Mango"];

fruits2.forEach((fruit,index) => {
  console.log(index + 1 + ". " + fruit);
});


// Welcome users

let users = ["Ali","Ahmed","Sara"];

users.forEach(user => {
  console.log("Welcome " + user);
});


// Total manually

let totalNums = [10,20,30];

let total = 0;

totalNums.forEach(num => {
  total += num;
});

console.log(total);


// Uppercase names

let studentNames = ["Ali","Ahmed"];

studentNames.forEach(name => {
  console.log(name.toUpperCase());
});


// ================= find() Practice =================

// First number > 25

let findNums = [10,20,30,40];

let firstLarge = findNums.find(num => num > 25);

console.log(firstLarge);


// Find user Ali

let users2 = ["Ahmed","Ali","Sara"];

let aliUser = users2.find(user => user === "Ali");

console.log(aliUser);


// First expensive product

let products = [
  {name:"Phone", price:500},
  {name:"Laptop", price:2000}
];

let expensiveProduct = products.find(product => product.price > 1000);

console.log(expensiveProduct);


// First even number

let evenNumbers = [1,3,5,8,10];

let firstEven = evenNumbers.find(num => num % 2 === 0);

console.log(firstEven);


// First failed student

let students3 = [
  {name:"Ali", pass:true},
  {name:"Ahmed", pass:false}
];

let failedStudent = students3.find(student => !student.pass);

console.log(failedStudent);


// ================= reduce() Practice =================

// Sum

let sumArr = [1,2,3,4];

let totalSum = sumArr.reduce((total,num) => total + num,0);

console.log(totalSum);


// Prices total

let priceArr = [100,200,300];

let totalPrices = priceArr.reduce((sum,price) => sum + price,0);

console.log(totalPrices);


// Maximum value

let maxNums = [10,50,30];

let maxValue = maxNums.reduce((a,b) => a > b ? a : b);

console.log(maxValue);


// Words sentence

let words = ["Hello","how","are","you"];

let sentence = words.reduce((a,b) => a + " " + b);

console.log(sentence);


// Shopping cart total

let cart = [
  {item:"Phone", price:500},
  {item:"Mouse", price:100}
];

let cartTotal = cart.reduce((sum,product) => sum + product.price,0);

console.log(cartTotal);


// ================= findLastIndex() Practice =================

// Last 2 index

let arr2 = [1,2,3,2,4,2];

let last2 = arr2.findLastIndex(num => num === 2);

console.log(last2);


// Last even number index

let evenArr = [1,3,4,7,8];

let lastEvenIndex = evenArr.findLastIndex(num => num % 2 === 0);

console.log(lastEvenIndex);


// Last Ali index

let names3 = ["Ali","Ahmed","Ali"];

let lastAli = names3.findLastIndex(name => name === "Ali");

console.log(lastAli);


// Last expensive product

let products2 = [
  {name:"Phone", price:500},
  {name:"Laptop", price:2000},
  {name:"TV", price:3000}
];

let lastExpensive = products2.findLastIndex(product => product.price > 1000);

console.log(lastExpensive);


// Last negative number index

let negativeArray = [5,-1,7,-8];

let lastNegative = negativeArray.findLastIndex(num => num < 0);

console.log(lastNegative);


// ================= Objects =================

// Student object

let student = {
  name:"Ali",
  age:20
};

console.log(student);


// Access properties

console.log(student.name);

console.log(student["age"]);


// Add new property

student.city = "Karachi";

console.log(student);


// Delete property

delete student.age;

console.log(student);


// Car object

let car = {
  brand:"Toyota",
  model:"Corolla"
};

console.log(car);


// Object function example

let person = {
  name:"Ali",
  greet:function(){
    console.log("Hello");
  }
};

person.greet();


// this keyword

let user = {
  name:"Ali",
  showName(){
    console.log(this.name);
  }
};

user.showName();


// Object keys

console.log(Object.keys(student));


// Object values

console.log(Object.values(student));


// ================= Nested Objects =================

// Object inside object

let userData = {
  name:"Ali",
  address:{
    city:"Karachi",
    country:"Pakistan"
  }
};

console.log(userData);


// User object with address

let userAddress = {
  name:"Ahmed",
  address:{
    city:"Lahore",
    zip:54000
  }
};

console.log(userAddress);


// Access nested city

console.log(userAddress.address.city);


// Student with marks

let studentMarks = {
  name:"Ali",
  marks:{
    math:90,
    english:80
  }
};

console.log(studentMarks);


// Company employee object

let company = {
  name:"ABC Ltd",
  employee:{
    id:1,
    name:"Ali"
  }
};

console.log(company);


// ================= Array of Objects =================

// Students array

let students = [
  {name:"Ali", marks:80},
  {name:"Ahmed", marks:60},
  {name:"Sara", marks:90}
];

console.log(students);


// Print names

students.forEach(student => {
  console.log(student.name);
});


// Passed students

let passed = students.filter(student => student.marks >= 70);

console.log(passed);


// Uppercase names

let upper = students.map(student => student.name.toUpperCase());

console.log(upper);


// Highest marks student

let topStudent = students.reduce((top,student) => {
  return student.marks > top.marks ? student : top;
});

console.log(topStudent);


// Total stock

let products3 = [
  {name:"Phone", stock:5},
  {name:"Laptop", stock:3}
];

let totalStock = products3.reduce((sum,product) => sum + product.stock,0);

console.log(totalStock);


// Push new object

students.push({
  name:"Usman",
  marks:75
});

console.log(students);


// Find user object

let users3 = [
  {id:1, name:"Ali"},
  {id:2, name:"Ahmed"}
];

let foundUser = users3.find(user => user.name === "Ali");

console.log(foundUser);


// Loop array of objects

students.forEach(student => {
  console.log(student.name, student.marks);
});
```
