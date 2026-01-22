function turnOn() {
    document.getElementById("status").innerText = "Status: ON";
    document.getElementById("reason").innerText =
        "Soil moisture is low. Irrigation started.";
}

function turnOff() {
    document.getElementById("status").innerText = "Status: OFF";
    document.getElementById("reason").innerText =
        "Soil moisture is sufficient. Irrigation stopped.";
}
