const tasks = [];

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

taskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        name: taskName,
        completed: false
    });

    taskInput.value = "";
    renderTasks();
});

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function (task, index) {
        const item = document.createElement("li");
        if (task.completed) {
            item.classList.add("completed");
        }

        const name = document.createElement("span");
        name.className = "task-name";
        name.textContent = task.name;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Undo" : "Complete";
        completeButton.addEventListener("click", function () {
            tasks[index].completed = !tasks[index].completed;
            renderTasks();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";
        deleteButton.addEventListener("click", function () {
            tasks.splice(index, 1);
            renderTasks();
        });

        actions.append(completeButton, deleteButton);
        item.append(name, actions);
        taskList.appendChild(item);
    });

    const completed = tasks.filter(task => task.completed).length;
    document.getElementById("totalCount").textContent = "Total: " + tasks.length;
    document.getElementById("pendingCount").textContent =
        "Pending: " + (tasks.length - completed);
    document.getElementById("completedCount").textContent =
        "Completed: " + completed;

    emptyMessage.hidden = tasks.length > 0;
}

renderTasks();
