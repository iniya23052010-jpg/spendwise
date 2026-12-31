
const profileForm = document.getElementById("profileForm");
const expenseForm = document.getElementById("expenseForm");

const profileSection = document.getElementById("profileSection");
const dashboardSection = document.getElementById("dashboardSection");

let profile = JSON.parse(localStorage.getItem("spendwiseProfile")) || null;
let expenses = JSON.parse(localStorage.getItem("spendwiseExpenses")) || [];

function saveProfile(event) {
    event.preventDefault();

    profile = {
        name: document.getElementById("userName").value.trim(),
        email: document.getElementById("userEmail").value.trim(),
        salary: Number(document.getElementById("userBudget").value)
    };

    localStorage.setItem("spendwiseProfile", JSON.stringify(profile));
    showDashboard();
}

function showDashboard() {
    if (!profile) {
        profileSection.hidden = false;
        dashboardSection.hidden = true;
        return;
    }

    profileSection.hidden = true;
    dashboardSection.hidden = false;

    document.getElementById("welcomeMessage").textContent =
        "Welcome, " + profile.name + "!";

    updateDashboard();
}

function updateDashboard() {
    const today = new Date().toDateString();

    const total = expenses.reduce((sum, item) => sum + item.amount, 0);

    const todayTotal = expenses
        .filter(item => new Date(item.date).toDateString() === today)
        .reduce((sum, item) => sum + item.amount, 0);

    const balance = profile.salary - total;

    document.getElementById("totalExpenses").textContent =
        "₹" + total.toLocaleString("en-IN");

    document.getElementById("todayExpenses").textContent =
        "₹" + todayTotal.toLocaleString("en-IN");

    document.getElementById("monthlyBudget").textContent =
        "₹" + profile.salary.toLocaleString("en-IN");

    // Display salary, expenses and balance
    document.getElementById("welcomeMessage").textContent =
        "Welcome, " + profile.name + "!";

    document.getElementById("analysis").textContent =
        "Total Salary: ₹" + profile.salary.toLocaleString("en-IN") +
        " | Total Expenses: ₹" + total.toLocaleString("en-IN") +
        " | Remaining Balance: ₹" + balance.toLocaleString("en-IN");

    // Expense history
    const history = document.getElementById("expenseHistory");
    history.innerHTML = "";

    if (expenses.length === 0) {
        history.textContent = "No expenses added yet.";
    }

    expenses.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "expense-item";

        const details = document.createElement("span");
        details.textContent =
            item.name + " - " + item.category + " - ₹" +
            item.amount.toLocaleString("en-IN");

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            expenses.splice(index, 1);
            saveExpenses();
            updateDashboard();
        });

        div.appendChild(details);
        div.appendChild(deleteButton);
        history.appendChild(div);
    });
}

function saveExpenses() {
    localStorage.setItem("spendwiseExpenses", JSON.stringify(expenses));
}

expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("expenseName").value.trim();
    const amount = Number(document.getElementById("expenseAmount").value);
    const category = document.getElementById("expenseCategory").value;

    if (!name || !category || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid expense details.");
        return;
    }

    expenses.push({
        name: name,
        amount: amount,
        category: category,
        date: new Date().toISOString()
    });

    saveExpenses();
    expenseForm.reset();
    updateDashboard();
});

profileForm.addEventListener("submit", saveProfile);

document.getElementById("editProfile").addEventListener("click", function() {
    document.getElementById("userName").value = profile.name;
    document.getElementById("userEmail").value = profile.email;
    document.getElementById("userBudget").value = profile.salary;

    profileSection.hidden = false;
    dashboardSection.hidden = true;
});

showDashboard();
