const groupName = "Group 9";

const memberNames = [
    "Manita Khatri",
    "Susmita Nepal",
    "Anil",
    "Shiva"
];

function findMembers(searchTerm) {
    const cards = document.querySelectorAll(".member-card");
    let count = 0;

    cards.forEach(function(card) {
        const name = card.querySelector("h3").textContent;

        if (name.toLowerCase().includes(searchTerm.toLowerCase())) {
            card.style.display = "block";
            count++;
        } else {
            card.style.display = "none";
        }
    });

    return count;
}

function getSearchMessage(count) {
    switch (count) {
        case 0:
            return "No member found. Try again!";
        case 1:
            return "1 member found in " + groupName + "!";
        default:
            return count + " members found in " + groupName + "!";
    }
}

function searchMembers() {
    const input = document.getElementById("memberSearch");
    const message = document.getElementById("searchMessage");
    const searchTerm = input.value.trim();

    if (searchTerm === "") {
        document.querySelectorAll(".member-card").forEach(function(card) {
            card.style.display = "";
        });

        message.textContent = "Please type a member name.";

    } else if (searchTerm.length < 2) {
        message.textContent = "Enter at least 2 characters.";

    } else {
        const count = findMembers(searchTerm);
        message.textContent = getSearchMessage(count);
    }
}

document.getElementById("searchButton")
    .addEventListener("click", searchMembers);

document.getElementById("memberSearch")
    .addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            searchMembers();
        }
    });
    
// 1. Student Array
let students = ["Anna", "Ken", "Mika"];

console.log("Students:", students);

// 2. Access Items
console.log(students[0]);
console.log(students[1]);
console.log(students[2]);

// 3. Array Length
console.log("Length:", students.length);

// 4. push()
students.push("John");
console.log("After push:", students);

// 5. pop()
students.pop();
console.log("After pop:", students);

// 6. unshift()
students.unshift("Ram");
console.log("After unshift:", students);

// 7. shift()
students.shift();
console.log("After shift:", students);

// 8. for loop
for (let i = 0; i < students.length; i++) {
    console.log(students[i]);
}

// 9. while loop
let i = 0;

while (i < students.length) {
    console.log(students[i]);
    i++;
}

// 10. Fruits Array
let fruits = ["Apple", "Banana", "Mango", "Orange"];

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// 11. Numbers Array and Sum
let numbers = [10, 20, 30, 40];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i];
}

console.log("Sum =", sum);

// 12. Reset Event
const studentForm = document.getElementById("studentForm");

if (studentForm) {
    studentForm.addEventListener("reset", function() {
        document.getElementById("message").textContent = "";
    });
}
