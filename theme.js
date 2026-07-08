// Apply saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}

// Find dark mode toggle (only exists on settings page)
const darkToggle = document.getElementById("darkMode");

if (darkToggle) {

    // Set switch position
    darkToggle.checked = localStorage.getItem("theme") === "dark";

    darkToggle.addEventListener("change", function () {

        if (this.checked) {
            document.body.classList.add("dark-mode");
            localStorage.setItem("theme", "dark");
        } else {
            document.body.classList.remove("dark-mode");
            localStorage.setItem("theme", "light");
        }

    });

}