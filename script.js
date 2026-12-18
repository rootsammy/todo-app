
// Create Variables
let darkThemeBtn = document.getElementById("darkThemeBtn");
let lightThemeBtn = document.getElementById("lightThemeBtn");
let bgImg = document.getElementById("bg-img");
let todoList = document.querySelector(".todo-list");
let addTodoInput = document.getElementById("addTodo");
let tasksLeft = document.getElementById("tasksLeft");
let allTasks = document.getElementById("allTasks");
let activeTasks = document.getElementById("activeTasks");
let completedTasks = document.getElementById("completedTasks");
let clearBtn = document.querySelector(".clear");

let todos = [];



// Swap buttons
darkThemeBtn.addEventListener("click", () => {
    darkThemeBtn.style.display = "none";
    lightThemeBtn.style.display = "block";
    document.body.classList.add("dark-mode");
    bgImg.src = "./images/bg-desktop-dark.jpg";
})

lightThemeBtn.addEventListener("click", () => {
    lightThemeBtn.style.display = "none";
    darkThemeBtn.style.display = "block";
    document.body.classList.remove("dark-mode");
    bgImg.src = "./images/bg-desktop-light.jpg";
})

// function to append todos to div

function appendToDiv(arr) {
    todoList.innerHTML = "";

    arr.forEach(todo => {
    let task = document.createElement("div");
    task.className = "todo";
    task.innerHTML = `
        <span class="bullet"></span>
        <p>${todo.title}</p>
    `;

    let bullet = task.querySelector(".bullet");
    let title = task.querySelector("p");

    bullet.addEventListener("click", () => {
        bullet.innerHTML = `<i class="fa-solid fa-check"></i>`;
        bullet.classList.toggle("checked");
        title.classList.toggle("slash");
        todo.completed = !todo.completed;
        let unCompletedTasks = todos.filter(task => task.completed === false);
        tasksLeft.textContent = unCompletedTasks.length;
        localStorage.setItem("todos", JSON.stringify(todos));
    });

    if(todo.completed) {
        bullet.innerHTML = `<i class="fa-solid fa-check"></i>`;
        bullet.classList.toggle("checked");
        title.classList.toggle("slash");
    }

        todoList.appendChild(task);
});
}



// add task to todo
let len = todos.length;
let nextId = len;

addTodoInput.addEventListener("keydown", (e) => {
    if(e.key === "Enter") {
        const newTask = {
            id: nextId,
            title: addTodoInput.value,
            completed: false,
            cleared: false,
        }

        todos = JSON.parse(localStorage.getItem("todos")) || [];
        console.log(todos);
        todos.push(newTask);
        addTodoInput.value = "";
        appendToDiv(todos);
        localStorage.setItem("todos", JSON.stringify(todos));
    }
})

// append todos to div
todos = JSON.parse(localStorage.getItem("todos")) || [];
console.log("todos", todos)
appendToDiv(todos);

// append tasks left to html
let unCompletedTasks = todos.filter(task => task.completed === false);
tasksLeft.textContent = tasksLeft.textContent > 0 ? unCompletedTasks.length : 0;


// filter based on complete status
allTasks.addEventListener("click", () => {
    allTasks.style.color = "hsl(220, 98%, 61%)";
    activeTasks.style.color = "hsl(237, 9%, 59%)";
    completedTasks.style.color = "hsl(237, 9%, 59%)";

    appendToDiv(todos);
});

activeTasks.addEventListener("click", () => {
    activeTasks.style.color = "hsl(220, 98%, 61%)";
    allTasks.style.color = "hsl(237, 9%, 59%)";
    completedTasks.style.color = "hsl(237, 9%, 59%)";

    const active = todos.filter(task => task.completed === false);
    appendToDiv(active);
});

completedTasks.addEventListener("click", () => {
    completedTasks.style.color = "hsl(220, 98%, 61%)";
    activeTasks.style.color = "hsl(237, 9%, 59%)";
    allTasks.style.color = "hsl(237, 9%, 59%)";

    const completed = todos.filter(task => task.completed === true);
    appendToDiv(completed);
});

// clear completed tasks
clearBtn.addEventListener("click", () => {
    let completed = todos.filter(t => t.completed === false);
    console.log(completed);
    todos = completed;
    localStorage.setItem("todos", JSON.stringify(todos));
    appendToDiv(todos);
})

// Drag and drop using sortable js
new Sortable(todoList, {
    animation: 150,
})



