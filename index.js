let showTask = true;
let tasks = JSON.parse(localStorage.getItem('tasks')) || []
const taskList = document.getElementById("task-list");

function AddTask() {
    const input = document.getElementById("add-task-input");
    const taskText = input.value.trim();

    if(taskText === "") {
        alert("Please Enter a Task");
        return;
    }

    tasks.push({
        uid: crypto.randomUUID(),
        taskText: taskText,
        completed: false,
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
    addTaskInList(tasks[tasks.length - 1]);
    input.value = "";
}

function showTasks() {
    showTask = !showTask;
    taskList.style.display=showTask?"":"none";
}

function addTaskInList(task) {
    const taskText = task.taskText;
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = taskText;


    const deleteBtn = document.createElement("button");
    const completedBtn = document.createElement("button");
    const operations = document.createElement("div");

    deleteBtn.textContent = "Delete";

    if(task.completed) {
        completedBtn.textContent = "Completed";
        completedBtn.classList.add("task-completed-btn");
    } else {
        completedBtn.textContent = "Pending";
        completedBtn.classList.add("task-pending-btn");
    }
    

    deleteBtn.classList.add('delete-btn');

    deleteBtn.addEventListener("click", () => {
        const index = tasks.findIndex(item => item.uid === task.uid);
        tasks.splice(index, 1);
        localStorage.setItem("tasks", JSON.stringify(tasks));
        li.remove();
    });

    completedBtn.addEventListener("click", () => {
        const isCompleted = task.completed;
        const index = tasks.findIndex(item => item.uid === task.uid);
        tasks[index].completed = !isCompleted;
        localStorage.setItem("tasks", JSON.stringify(tasks));

        if(isCompleted) {
            completedBtn.textContent = "Pending";            
            completedBtn.classList.remove("task-completed-btn");
            completedBtn.classList.add("task-pending-btn");
        } else {
            completedBtn.textContent ="Completed";
            completedBtn.classList.remove("task-pending-btn");
            completedBtn.classList.add("task-completed-btn");
        }
    });


    deleteBtn.classList.add('delete-btn')
    span.classList.add('task-content')

    operations.appendChild(completedBtn);
    operations.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(operations);

    taskList.appendChild(li);
}

function loadTask() {
    tasks.forEach((task) => {
        addTaskInList(task);
    });
}

loadTask();