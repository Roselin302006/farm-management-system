function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const error = document.getElementById("error");

    if (username === "admin" && password === "admin123") {
        window.location.href = "/home";
    } else {
        error.innerText = "Invalid username or password";
        error.style.color = "red";
    }
}
