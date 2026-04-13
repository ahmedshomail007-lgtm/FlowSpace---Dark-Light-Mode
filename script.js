const toggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
    document.body.classList.toggle("dark-mode", theme === "dark");
    toggle.checked = theme === "dark";
}

document.addEventListener("DOMContentLoaded", () => {
    let savedTheme = localStorage.getItem("theme");

    if (!savedTheme) {
        savedTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light";
    }

    applyTheme(savedTheme);
});

toggle.addEventListener("change", () => {
    const theme = toggle.checked ? "dark" : "light";
    applyTheme(theme);
    localStorage.setItem("theme", theme);
});