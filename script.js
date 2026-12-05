
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
    let input = document.getElementById("taskInput");

    if (input.value.trim() === "") {
        return;
    }

    tasks.push({
        text: input.value.trim(),
        completed: false
    });

    input.value = "";
    saveTasks();
    displayTasks();
}

function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.style.flex = "0";
        checkbox.onchange = () => toggleTask(index);

        let span = document.createElement("span");
        span.textContent = task.text;
        span.style.flex = "1";
        span.style.overflowWrap = "anywhere";

        let button = document.createElement("button");
        button.className = "delete-btn";
        button.textContent = "✕";
        button.onclick = () => deleteTask(index);

        li.append(checkbox, span, button);
        list.appendChild(li);
    });

    updateProgress();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;

    saveTasks();
    displayTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);

    saveTasks();
    displayTasks();
}

function updateProgress() {
    let completed = tasks.filter(task => task.completed).length;

    let percentage = tasks.length === 0
        ? 0
        : Math.round((completed / tasks.length) * 100);

    document.getElementById("percentage").textContent =
        percentage + "%";

    document.getElementById("progressBar").style.width =
        percentage + "%";
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

document.getElementById("taskInput").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});

displayTasks();
