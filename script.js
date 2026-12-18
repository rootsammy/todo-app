
// Create Variables
let darkThemeBtn = document.getElementById("darkThemeBtn");
let lightThemeBtn = document.getElementById("lightThemeBtn");
let bgImg = document.getElementById("bg-img");
let todoList = document.querySelector(".todo-list");
let addTodoInput = document.getElementById("addTodo");

let todos = [
    
];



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
        localStorage.setItem("todos", JSON.stringify(todos));
    });

    if(todo.completed) {
        bullet.innerHTML = `<i class="fa-solid fa-check"></i>`;
        bullet.classList.toggle("checked");
        title.classList.toggle("slash");
    }

    todoList.prepend(task);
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
        }

        todos.push(newTask);
        addTodoInput.value = "";
        appendToDiv(todos);
        localStorage.setItem("todos", JSON.stringify(todos));
    }
})

// append todos to div
todos = JSON.parse(localStorage.getItem("todos"));
appendToDiv(todos);

