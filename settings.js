const savedTheme = localStorage.getItem("darkMode");

if (savedTheme === "true") {

    darkModeToggle.checked = true;

    document.body.classList.add("dark");

}

const darkModeToggle = document.querySelector(
    ".toggle input"
);

darkModeToggle.addEventListener("change", () => {

    document.body.classList.toggle("dark");

});

document.querySelector(".save-btn")
.addEventListener("click", () => {

    alert("✅ Settings Saved Successfully!");

});