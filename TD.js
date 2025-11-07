function showTaskSection() {
  document.getElementById("taskSection").classList.remove("hidden");
}

function showSection(sectionId) {

  const sections = ["allTasks", "completedTasks", "deletedTasks"];
  sections.forEach(id => {
    document.getElementById(id).classList.add("hidden");
  });

  document.getElementById(sectionId).classList.remove("hidden");
}

function add() {
  const taskText = document.getElementById("text").value.trim();
  const dueTime = document.getElementById("dueTime").value;

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const taskDiv = document.createElement("div");
  taskDiv.className = "task-item";

  taskDiv.innerHTML = `
    <p><strong>${taskText}</strong> <br>
    <small>${dueTime ? "Due: " + dueTime : ""}</small></p>
    <button onclick="markComplete(this)">✔️ Done</button>
    <button onclick="deleteTask(this)">🗑️ Delete</button>
  `;

  document.getElementById("allTasks").appendChild(taskDiv);

  document.getElementById("text").value = "";
  document.getElementById("dueTime").value = "";
}

function markComplete(btn) {
  const task = btn.parentElement;
  task.querySelector("button[onclick='markComplete(this)']").remove();
  task.querySelector("button[onclick='deleteTask(this)']").remove();

  const completedBtn = document.createElement("button");
  completedBtn.textContent = " Restore";
  completedBtn.onclick = function () {
    restoreTask(this, "allTasks");
  };
  task.appendChild(completedBtn);

  document.getElementById("completedTasks").appendChild(task);
}

function deleteTask(btn) {
  const task = btn.parentElement;
  task.querySelector("button[onclick='markComplete(this)']")?.remove();
  task.querySelector("button[onclick='deleteTask(this)']")?.remove();

  const restoreBtn = document.createElement("button");
  restoreBtn.textContent = " Restore";
  restoreBtn.onclick = function () {
    restoreTask(this, "allTasks");
  };
  task.appendChild(restoreBtn);

  document.getElementById("deletedTasks").appendChild(task);
}

function restoreTask(btn, targetSection) {
  const task = btn.parentElement;
  btn.remove();

  task.innerHTML += `
    <button onclick="markComplete(this)">✔️ Done</button>
    <button onclick="deleteTask(this)">🗑️ Delete</button>
  `;

  document.getElementById(targetSection).appendChild(task);
}
