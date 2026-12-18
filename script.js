
// Create Variables
let darkThemeBtn = document.getElementById("darkThemeBtn");
let lightThemeBtn = document.getElementById("lightThemeBtn");
let bgImg = document.getElementById("bg-img");

let todos = [
    {
        id: 0,
        title: "Jog around the park 3x",
        completed: false,
    },
    {
        id: 1,
        title: "10 minutes medidation",
        completed: false,
    },
    {
        id: 2,
        title: "Complete todo app on FrontEnd Mentor",
        completed: false,
    }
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