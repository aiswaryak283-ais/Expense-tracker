let expenses = JSON.parse(localStorage.getItem("myExpenses")) || [];
let currentFilter = "All";

function saveData() {
  localStorage.setItem("myExpenses", JSON.stringify(expenses));
}

function showList() {
  let list = document.getElementById("list");
  list.innerHTML = "";
  let total = 0;
  expenses.forEach((item, index) => {
    if (currentFilter === "All" || item.category === currentFilter) {
      total = total + Number(item.amount);
      let li = document.createElement("li");
      li.innerHTML = `<span>${item.name} (${item.category})<br><small style="color:#888;">${item.date || 'Old entry'}</small></span><span>₹${item.amount} <span class="delete" onclick="deleteExpense(${index})">X</span></span>`;
      list.appendChild(li);
    }
  });
  document.getElementById("total").innerText = total;
}

function addExpense() {
  let name = document.getElementById("name").value;
  let amount = document.getElementById("amount").value;
  let category = document.getElementById("category").value;
  let date = document.getElementById("date").value || new Date().toISOString().split('T')[0];
  if (name === "" || amount === "") {
    alert("Please fill both boxes");
    return;
  }
  expenses.push({ name: name, amount: amount, category: category, date: date });
  saveData();
  showList();
  document.getElementById("name").value = "";
  document.getElementById("amount").value = "";
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  saveData();
  showList();
}

function filterExpense(cat) {
  currentFilter = cat;
  showList();
}
showList();
