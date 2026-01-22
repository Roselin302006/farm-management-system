window.onload = function () {
    const welcome = document.getElementById("welcomeMsg");
    const time = new Date().toLocaleString();

    welcome.innerText = "Welcome to Farm Management System";
    document.getElementById("dateTime").innerText = "Login Time: " + time;
};
