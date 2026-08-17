// Level 1 — Variables & Operators

// 1. Salary Calculator

let salary1 = 30000;
let bonus1 = 5000;
let tax1 = 2000;

let finalSalary = salary1 + bonus1 - tax1;

console.log("Final Salary: " + finalSalary);

// 2. Predict the Output

let a2 = 10;
let b2 = a2++;
let c2 = ++a2;

console.log(a2);
console.log(b2);
console.log(c2);

// 3. Logical Operators

console.log((10 > 5 && 20 < 10) || 5 === "5");
console.log(10 < 5 || (20 >= 20 && 5 == "5"));
console.log(!(10 > 5));

// Level 2 — Conditions

// 4. ATM Withdrawal

let balance4 = 10000;
let withdrawal4 = 2500;

if (withdrawal4 > 0 && withdrawal4 <= balance4 && withdrawal4 % 100 === 0) {
  balance4 = balance4 - withdrawal4;
  console.log("Withdrawal successful");
  console.log("Remaining balance: ₹" + balance4);
} else if (withdrawal4 <= 0) {
  console.log("Invalid withdrawal amount");
} else if (withdrawal4 > balance4) {
  console.log("Insufficient balance");
} else {
  console.log("Amount must be a multiple of 100");
}

// 5. Student Grade

let mark5 = 78;

if (mark5 >= 90 && mark5 <= 100) {
  console.log("A");
} else if (mark5 >= 80) {
  console.log("B");
} else if (mark5 >= 70) {
  console.log("C");
} else if (mark5 >= 60) {
  console.log("D");
} else {
  console.log("Fail");
}

// 6. Nested Login

let username6 = "admin";
let password6 = "1234";
let otp6 = 5555;

if (username6 === "admin") {
  if (password6 === "1234") {
    if (otp6 === 5555) {
      console.log("Login successful");
    } else {
      console.log("Invalid OTP");
    }
  } else {
    console.log("Invalid password");
  }
} else {
  console.log("Invalid username");
}

// Level 3 — Loops

// 7. Number Pattern

for (let i7 = 1; i7 <= 10; i7++) {
  console.log(i7);
}

// 8. Multiplication Table

let num8 = 7;

for (let i8 = 1; i8 <= 10; i8++) {
  console.log(num8 + " x " + i8 + " = " + num8 * i8);
}

// 9. Reverse Countdown

let count9 = 10;

while (count9 >= 0) {
  console.log(count9);
  count9--;
}

// 10. OTP System

let correctOTP10 = 1234;
let attempts10 = 0;
let verified10 = false;

while (attempts10 < 3) {
  let userOTP10 = Number(prompt("Enter OTP:"));
  attempts10++;

  if (userOTP10 === correctOTP10) {
    console.log("OTP verified");
    verified10 = true;
    break;
  } else {
    console.log("Incorrect OTP");
  }
}

if (verified10 === false) {
  console.log("Account blocked");
}

// Level 4 — Arrays & Objects

// 11. Array Search

let fruits11 = ["apple", "banana", "orange", "grapes", "mango"];

for (let fruit11 of fruits11) {
  console.log(fruit11);
}

console.log("First fruit: " + fruits11[0]);
console.log("Last fruit: " + fruits11[fruits11.length - 1]);

// 12. Object Details

let employee12 = {
  name: "Arun",
  empId: "STK-101",
  role: "Developer",
  salary: 45000,
};

for (let key12 in employee12) {
  console.log(key12 + " : " + employee12[key12]);
}

// Level 5 — Functions

// 13. Calculator Function

function calculator13(a, b, operator) {
  if (operator === "+") {
    return a + b;
  } else if (operator === "-") {
    return a - b;
  } else if (operator === "*") {
    return a * b;
  } else if (operator === "/") {
    return a / b;
  } else if (operator === "%") {
    return a % b;
  } else {
    return "Invalid operator";
  }
}

console.log(calculator13(20, 5, "+"));
console.log(calculator13(20, 5, "*"));

// 14. Employee Salary

function salaryDetails14(salary, bonus) {
  return salary + bonus;
}

console.log(salaryDetails14(40000, 5000));

// 15. Function With Default Parameter

function employeeDetails15(name, role = "Trainee") {
  console.log("Name: " + name);
  console.log("Role: " + role);
}

employeeDetails15("Arun");
employeeDetails15("Kamal", "Developer");

// Level 6 — Advanced Functions

// 16. Callback Task

function add16(a, b) {
  return a + b;
}

function sub16(a, b) {
  return a - b;
}

function mul16(a, b) {
  return a * b;
}

function calculate16(a, b, callback) {
  return callback(a, b);
}

console.log(calculate16(20, 10, add16));
console.log(calculate16(20, 10, sub16));
console.log(calculate16(20, 10, mul16));

// 17. Generator Task

function* rewards17() {
  yield "₹100 Cashback";
  yield "10% Discount";
  yield "₹500 Cashback";
  yield "20% Discount";
  yield "Better Luck Next Time";
}

let reward17 = rewards17();

console.log(reward17.next().value);
console.log(reward17.next().value);
console.log(reward17.next().value);
console.log(reward17.next().value);
console.log(reward17.next().value);

// Level 7 — Spread / Rest / Destructuring

// 18. Spread Operator

let frontend18 = ["HTML", "CSS", "JavaScript"];
let backend18 = ["Node", "Express", "MongoDB"];

let fullStack18 = [...frontend18, ...backend18];

console.log(fullStack18);

// 19. Array Destructuring

let student19 = ["Arun", "ECE", 8.5, "Developer"];

let [name19, department19, cgpa19, role19] = student19;

console.log(name19);
console.log(department19);
console.log(cgpa19);
console.log(role19);

// 20. Nested Object Destructuring

let company20 = {
  name: "Stackly",
  employee: {
    name: "Arun",
    role: "Developer",
    salary: 50000,
  },
};

let {
  employee: { name: employeeName20, role: role20, salary: salary20 },
} = company20;

console.log(employeeName20);
console.log(role20);
console.log(salary20);

// Final Challenge — Mini Project

let students = [
  {
    name: "Arun",
    department: "ECE",
    mark: 85,
  },
  {
    name: "Kamal",
    department: "CSE",
    mark: 72,
  },
  {
    name: "Livin",
    department: "ECE",
    mark: 92,
  },
];

function displayStudents() {
  for (let student of students) {
    let {
      name: studentName,
      department: studentDepartment,
      mark: studentMark,
    } = student;

    console.log(studentName, studentDepartment, studentMark);
  }
}

function displayECEStudents() {
  for (let student of students) {
    let { name: studentName, department: studentDepartment } = student;

    if (studentDepartment === "ECE") {
      console.log(studentName);
    }
  }
}

function displayAbove80() {
  for (let student of students) {
    let { name: studentName, mark: studentMark } = student;

    if (studentMark > 80) {
      console.log(studentName);
    }
  }
}

function calculateTotal() {
  let totalMarks = 0;

  for (let student of students) {
    totalMarks = totalMarks + student.mark;
  }

  return totalMarks;
}

function calculateAverage() {
  return calculateTotal() / students.length;
}

function findHighest() {
  let highestMark = students[0].mark;

  for (let student of students) {
    if (student.mark > highestMark) {
      highestMark = student.mark;
    }
  }

  return highestMark;
}

function findLowest() {
  let lowestMark = students[0].mark;

  for (let student of students) {
    if (student.mark < lowestMark) {
      lowestMark = student.mark;
    }
  }

  return lowestMark;
}

console.log("All Students");
displayStudents();

console.log("ECE Students");
displayECEStudents();

console.log("Students Above 80");
displayAbove80();

console.log("Total Marks: " + calculateTotal());

console.log("Average Marks: " + calculateAverage());

console.log("Highest Mark: " + findHighest());

console.log("Lowest Mark: " + findLowest());
