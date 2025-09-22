et tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let taskList = document.getElementById("taskList");

document.getElementById("addTaskBtn").addEventListener("click", addTask);
document.getElementById("filterBtn").addEventListener("click", filterTasks);

function addTask() {
let name = document.getElementById("taskName").value;
let cat = document.getElementById("taskCategory").value;
let deadline = document.getElementById("taskDeadline").value;
let status = document.getElementById("taskStatus").value;

if (name === "" || cat === "" || deadline === "") {
alert("Fill everything");
return;
}

let task = {
name: name,
category: cat,
deadline: deadline,
status: status
};

tasks.push(task);
save();
showTasks(tasks);
}

function showTasks(list) {
let today = new Date().toISOString().split("T")[0];
taskList.innerHTML = "";

list.forEach((t, i) => {
if (t.status !== "Completed" && t.deadline < today) {
t.status = "Overdue";
}

let row = document.createElement("tr");
if (t.status === "Overdue") row.classList.add("overdue");

row.innerHTML = `
<td>${t.name}</td>
<td>${t.category}</td>
<td>${t.deadline}</td>
<td>${t.status}</td>
<td>
<select onchange="changeStatus(${i}, this.value)">
<option ${t.status==="In Progress"?"selected":""}>In Progress</option>
<option ${t.status==="Completed"?"selected":""}>Completed</option>
<option ${t.status==="Overdue"?"selected":""}>Overdue</option>
</select>
</td>
`;
taskList.appendChild(row);
});
save();
}

function changeStatus(i, newStatus) {
tasks[i].status = newStatus;
save();
showTasks(tasks);
}

function filterTasks() {
let status = document.getElementById("statusFilter").value;
let cat = document.getElementById("categoryFilter").value.toLowerCase();
let filtered = tasks;

if (status !== "All") {
filtered = filtered.filter(t => t.status === status);
}

if (cat) {
filtered = filtered.filter(t => t.category.toLowerCase() === cat);
}

showTasks(filtered);
}

function save() {
localStorage.setItem("tasks", JSON.stringify(tasks));
}

showTasks(tasks);