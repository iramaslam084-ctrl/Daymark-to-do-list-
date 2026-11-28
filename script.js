let tasks = [];
let listCreated = false;

function createList() {

    if (listCreated == false) {

        listCreated = true;

        document.getElementById("taskInput").disabled = false;
        document.getElementById("addBtn").disabled = false;
        document.getElementById("resetBtn").disabled = false;
        document.getElementById("createBtn").disabled = true;

        document.getElementById("emptyState").style.display = "none";
        document.getElementById("message").textContent =
        "Your list is ready. Add your first task.";

        document.getElementById("taskInput").focus();

        console.log("List created");

    }

}

function addTask() {

    if (listCreated == true) {

        let task = document.getElementById("taskInput").value;

        if (task.trim() != "") {

            tasks.push(task.trim());

            document.getElementById("taskInput").value = "";

            showTasks();

            console.log("Task added");

        }
        else {

            alert("Please enter a task.");

        }

    }
    else {

        alert("Please create your list first.");

    }

}

function editTask(index) {

    let updatedTask = prompt("Edit your task:", tasks[index]);

    if (updatedTask != null) {

        if (updatedTask.trim() != "") {

            tasks[index] = updatedTask.trim();

            showTasks();

            console.log("Task updated");

        }
        else {

            alert("Task cannot be empty.");

        }

    }

}

function deleteTask(index) {

    let answer = confirm("Do you want to delete this task?");

    if (answer == true) {

        tasks.splice(index, 1);

        showTasks();

        console.log("Task deleted");

    }

}

function showTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {

        let li = document.createElement("li");

        let taskName = document.createElement("span");

        taskName.className = "task-name";
        taskName.textContent = tasks[i];

        let buttons = document.createElement("div");

        buttons.className = "task-buttons";

        let editBtn = document.createElement("button");

        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";

        editBtn.onclick = function() {
            editTask(i);
        };

        let deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.onclick = function() {
            deleteTask(i);
        };

        buttons.appendChild(editBtn);
        buttons.appendChild(deleteBtn);

        li.appendChild(taskName);
        li.appendChild(buttons);

        taskList.appendChild(li);

    }

    document.getElementById("taskCount").textContent = tasks.length;

    if (tasks.length == 0) {

        document.getElementById("emptyState").style.display = "block";
        document.getElementById("message").textContent =
        "Your list is empty. Add a task to begin.";

    }
    else {

        document.getElementById("emptyState").style.display = "none";
        document.getElementById("message").textContent =
        "You have " + tasks.length + " task(s) in your list.";

    }

}

function resetList() {

    let answer = confirm("Are you sure you want to clear the whole list?");

    if (answer == true) {

        tasks = [];

        showTasks();

        console.log("List reset");

    }

}

// Press Enter to add a task
document.getElementById("taskInput").addEventListener("keydown", function(event) {

    if (event.key == "Enter") {
        addTask();
    }

});
