window.onload = function () {
    document.getElementById("monitorData").innerHTML = `
        <p><b>Soil Moisture:</b> 45%</p>
        <p><b>Soil Temperature:</b> 26°C</p>
        <p><b>Crop Health:</b> Good</p>
        <p><b>Water Usage:</b> Normal</p>
        <p><b>Last Updated:</b> ${new Date().toLocaleString()}</p>
    `;
};
