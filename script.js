
const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀️ โหมดสว่าง";
    } else {
        themeButton.textContent = "🌙 โหมดมืด";
    }

});
