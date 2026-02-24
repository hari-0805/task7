// LEVEL 1 – DATE TASKS

// Task 1 – Digital Clock
let sec = 0;
let clock = setInterval(()=>{
    let now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let ampm = hours >=12? "PM":"AM";
    hours = hours % 12 || 12;
    console.log(`${hours} : ${minutes} : ${seconds} ${ampm}`);
    sec++;
    if (sec === 10) {
    clearInterval(clock);
    console.log("Clock Stopped");
  }
}, 1000);

// Task 2 – Age Calculator
let year = 2003;
let month = 5; 
let bdate = 10;
let today = new Date();
let birth = new Date(year, month, bdate);
let years = today.getFullYear() - birth.getFullYear();
let months = today.getMonth() - birth.getMonth();
let days = today.getDate() - birth.getDate();
if (days < 0) {
  months--;
  days += 30;
}

if (months < 0) {
  years--;
  months += 12;
}
console.log(`You are ${years} years, ${months} months and ${days} days old`);

// LEVEL 2 – ASYNCHRONOUS TASKS

// Task 3 – Execution Order & Event Loop

console.log("Start");
setTimeout(() => {
  console.log("Middle");
}, 0);
console.log("End");

// Task 4 – Countdown Timer

let count = 10;
let timer = setInterval(() => {
  console.log(count);
  count--;
  if (count < 0) {
    clearInterval(timer);
    console.log("Time Up!");
  }
}, 1000);

// LEVEL 3 – PROMISE TASKS

// Task 5 – Custom Promise

function check(marks) {
  return new Promise((resolve, reject) => {
    if (marks >= 35) {
      resolve("Pass");
    } else {
      reject("Fail");
    }
  });
}
check(45)
  .then(result => console.log(result))
  .catch(error => console.log(error))
  .finally(() => console.log("Result Checked"));

 // Task 6 – Promise Chain

 function step1() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Step 1 Completed"), 1000);
  });
}
function step2() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Step 2 Completed"), 1000);
  });
}
function step3() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Step 3 Completed"), 1000);
  });
}
step1()
  .then(msg => {
    console.log(msg);
    return step2();
  })
  .then(msg => {
    console.log(msg);
    return step3();
  })
  .then(msg => {
    console.log(msg);
    console.log("All Steps Done");
  });

  // LEVEL 4 – FETCH API TASKS

  // Task 7 – Product Title List

  fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => {
    data.forEach(p => console.log(p.title));
    console.log(data.length);
    console.log(data[0].price);
  });

  // Task 8 – Filter Expensive Products (> 500)

  fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => {
    let expensive = data
      .filter(p => p.price > 500)
      .map(p => ({ title: p.title, price: p.price }));
    console.log(expensive);
  });

  // Task 9 – Error Handling

  fetch("https://fakestoreapi.com/wrongurl")
  .then(res => {
    if (!res.ok) throw new Error("API Error");
    return res.json();
  })
  .catch(() => {
    console.log("Failed to load products. Please try again.");
  });

  // LEVEL 5 – MINI PROJECT – PRODUCT DASHBOARD

  console.log("Loading products...");

fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => {
    console.log(data.length);
    data
      .sort((a, b) => a.price - b.price)
      .forEach(p => {
        console.log(p.title);
        console.log(p.price);
        console.log(p.image);
      });
  })
  .catch(() => {
    console.log("Error loading products");
  });