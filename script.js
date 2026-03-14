// Scroll animation

const faders = document.querySelectorAll(".fade");

window.addEventListener("scroll", () => {
    faders.forEach(el => {
        const top = el.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {
            el.classList.add("show");
        }
    });
});


// DARK MODE TOGGLE

document.addEventListener("DOMContentLoaded", function () {

    const toggle = document.getElementById("themeToggle");

    // Apply saved theme
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");

        if (toggle) {
            toggle.checked = true;
        }
    }

    if (toggle) {

        toggle.addEventListener("change", function () {

            if (this.checked) {
                document.body.classList.add("dark-mode");
                localStorage.setItem("theme", "dark");
            } 
            else {
                document.body.classList.remove("dark-mode");
                localStorage.setItem("theme", "light");
            }

        });

    }

});