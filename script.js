document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.querySelector(".login-form");

    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        // Simple placeholder for login logic
        if (username === "venom" && password === "os") {
            alert("Access Granted! Redirecting to VENOM OS...");
            window.location.href = "main.html"; // Redirect to the main AI interface
        } else {
            alert("Access Denied. Incorrect credentials.");
        }
    });
});
