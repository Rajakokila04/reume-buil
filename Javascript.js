// Select elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage on page load
document.addEventListener("DOMContentLoaded", loadTasks);

// Add new task
addBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText === "") return; // Ignore empty input
  addTask(taskText);
  saveTask(taskText);
  taskInput.value = ""; // Clear input
});

// Function to create a task item in the DOM
function addTask(taskText, isCompleted = false) {
  const li = document.createElement("li");
  li.innerHTML = `
    <span class="${isCompleted ? "completed" : ""}">${taskText}</span>
    <button class="delete">X</button>
  `;

  // Toggle completed
  li.querySelector("span").addEventListener("click", () => {
    li.querySelector("span").classList.toggle("completed");
    updateStorage();
  });

  // Delete task
  li.querySelector(".delete").addEventListener("click", () => {
    li.remove();
    updateStorage();
  });

  taskList.appendChild(li);
}

// Save task to localStorage
function saveTask(taskText) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push({ text: taskText, completed: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => addTask(task.text, task.completed));
}

// Update localStorage after task changes
function updateStorage() {
  let tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    tasks.push({
      text: li.querySelector("span").innerText,
      completed: li.querySelector("span").classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
}
