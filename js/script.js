let expenses = JSON.parse(localStorage.getItem("expense")) || [];
let total = 0;
let edit = null;

function LoadExpense() {
  const container = document.getElementById("container");
  let list = document.getElementById("list");
  list.innerHTML = "";
  total = 0;
  expenses.forEach((item, index) => {
    let li = document.createElement("li");
    li.innerHTML = `
                <span>${item.fulltitle}</span>
    <span>Rs ${item.fullamount}</span>
              <button onClick="edititem(${index})">Edit</button>
              <button onClick="deleteitem(${index})">Delete</button>
              `;
    list.appendChild(li);
    total += Number(item.fullamount);
  });
  let totals = (document.getElementById("total").textContent =
    `Total Spending Rs ${total}`);
}

function edititem(index) {
  let title = (document.getElementById("expense").value =
    expenses[index].fulltitle);
  let amount = (document.getElementById("amount").value =
    expenses[index].fullamount);
  edit = index;
  console.log(index);
}

function deleteitem(index) {
  expenses.splice(index, 1);
  LoadExpense();
  document.getElementById("expense").value = "";
  document.getElementById("amount").value = "";
  localStorage.setItem("expense", JSON.stringify(expenses));
}

let btn = document.getElementById("btn");
btn.addEventListener("click", function () {
  let title = document.getElementById("expense");
  let fulltitle = title.value;
  let amount = document.getElementById("amount");
  let fullamount = amount.value;
  if (fulltitle.trim() === "" || fullamount === "") {
    alert("please fill the input");
    return;
  }
  const expense = { fulltitle, fullamount };
  if (edit === null) {
    expenses.push(expense);
  } else {
    expenses[edit] = { fulltitle, fullamount };
    edit = null;
  }

  localStorage.setItem("expense", JSON.stringify(expenses));
  LoadExpense();
  document.getElementById("expense").value = "";
  document.getElementById("amount").value = "";
  console.log(expenses[0]);
});
LoadExpense();
