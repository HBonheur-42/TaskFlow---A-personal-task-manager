const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const allBtn = document.getElementById("allBtn");
const pendingBtn = document.getElementById("pendingBtn");
const completedBtn = document.getElementById("completedBtn");

const completedSection = document.getElementById("completedSection");
let currentFilter = "all" ;

function filterTasks(filter) {
    currentFilter = filter;

    taskList.classList.toggle("show-completed-clean", filter === "completed");

    const tasks = taskList.querySelectorAll("li");

    tasks.forEach(function(task) {

        if (filter === "all") {
            task.style.display = "flex";
        }
else if (filter === "pending") {
            task.style.display = task.classList.contains("completed")
                ? "none" : "flex";
        }

        else if (filter === "completed") {
            task.style.display = task.classList.contains("completed")
                ? "flex" : "none";
        }

    });
}

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");
    li.tabIndex = 0 ;

    const span = document.createElement("span");
    span.textContent = taskText;

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    completeBtn.addEventListener("click", function() {
    li.classList.toggle("completed");
    updateStats();
    filterTasks(currentFilter) ;
});
    deleteBtn.addEventListener("click", function() {
        li.remove();
        updateStats();
    });
    li.addEventListener("keydown" , function(de){
        if(de.key === "Backspace"){
            li.remove();
        }
    })

    li.appendChild(span);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
    updateStats() ;

    taskInput.value = "";

}

addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", function(ev){
    if(ev.key === "Enter"){
        addTask() ;
    }
}) ;

document.addEventListener("keydown", function(d) {
    if (d.key === "Backspace") {
        if (d.target === taskInput) {
            return;
        }

        taskList.lastElementChild?.remove();
        updateStats();
    }
});

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");


function updateStats() {
    const total = taskList.querySelectorAll("li").length;

    const completed = taskList.querySelectorAll("li.completed").length;

    const pending = total - completed;

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    pendingTasks.textContent = pending;
}

allBtn.addEventListener("click", function() {
    filterTasks("all");
});

pendingBtn.addEventListener("click", function() {
    filterTasks("pending");
});

completedBtn.addEventListener("click", function() {
    filterTasks("completed");
});