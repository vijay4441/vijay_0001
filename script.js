// Array to store tasks
let tasks = [];

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Add task
addTaskBtn.addEventListener("click", function () {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    tasks.push(taskText);
    taskInput.value = "";
    renderTasks();
});

// Render tasks
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        const leftDiv = document.createElement("div");
        leftDiv.className = "task-left";

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        // Task Text
        const span = document.createElement("span");
        span.textContent = "📝 " + task;

        checkbox.addEventListener("change", function () {
            span.classList.toggle("completed");
        });

        // Delete Button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "❌";
        deleteBtn.className = "delete-btn";
        deleteBtn.addEventListener("click", function () {
            tasks.splice(index, 1);
            renderTasks();
        });

        leftDiv.appendChild(checkbox);
        leftDiv.appendChild(span);
        li.appendChild(leftDiv);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });
}
