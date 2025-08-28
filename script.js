// ==========================
// Part 1: Basics
// ==========================

// Variable declarations + conditional
function checkAge() {
  let age = prompt("Enter your age:");
  age = Number(age);

  if (age >= 18) {
    document.getElementById("ageResult").innerText = "✅ You are an adult!";
  } else {
    document.getElementById("ageResult").innerText = "❌ You are a minor.";
  }
}

// ==========================
// Part 2: Functions
// ==========================

// Reusable function to calculate total price
function calculateTotal(price, quantity) {
  return price * quantity;
}

function showTotal() {
  let total = calculateTotal(50, 3); // Example: 50 x 3
  document.getElementById("totalResult").innerText = "Total = $" + total;
}

// ==========================
// Part 3: Loops
// ==========================

// For loop example: countdown
function countdown() {
  let list = document.getElementById("countdownList");
  list.innerHTML = ""; // clear previous list

  for (let i = 5; i >= 1; i--) {
    let li = document.createElement("li");
    li.innerText = i;
    list.appendChild(li);
  }

  let done = document.createElement("li");
  done.innerText = "🚀 Blast off!";
  list.appendChild(done);
}

// While loop example
function addListItem() {
  let list = document.getElementById("dynamicList");
  let itemNumber = list.children.length + 1;

  let li = document.createElement("li");
  li.innerText = "Item " + itemNumber;
  list.appendChild(li);
}

// ==========================
// Part 4: DOM Manipulation
// ==========================

let toggleBtn = document.getElementById("toggleBtn");
let toggleText = document.getElementById("toggleText");

toggleBtn.addEventListener("click", function() {
  if (toggleText.style.display === "none") {
    toggleText.style.display = "block";
  } else {
    toggleText.style.display = "none";
  }
});