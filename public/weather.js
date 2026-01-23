function checkWeather() {
    const city = document.getElementById("cityName").value.toLowerCase();
    const result = document.getElementById("weatherResult");

    if (city === "chennai") {
        result.innerHTML = `
            <h3>City: Chennai</h3>
            <p><b>Temperature:</b> 32°C</p>
            <p><b>Humidity:</b> 60%</p>
            <p><b>Condition:</b> Sunny</p>
        `;
    }
    else if (city === "coimbatore") {
        result.innerHTML = `
            <h3>City: Coimbatore</h3>
            <p><b>Temperature:</b> 28°C</p>
            <p><b>Humidity:</b> 70%</p>
            <p><b>Condition:</b> Cloudy</p>
        `;
    }
    else if (city === "madurai") {
        result.innerHTML = `
            <h3>City: Madurai</h3>
            <p><b>Temperature:</b> 34°C</p>
            <p><b>Humidity:</b> 55%</p>
            <p><b>Condition:</b> Sunny</p>
        `;
    }
     else if (city === "trichy") {
    result.innerHTML = `
        <h3>City: Trichy</h3>
        <p><b>Temperature:</b> 35°C</p>
        <p><b>Humidity:</b> 65%</p>
        <p><b>Condition:</b> Sunny</p>
    `;
}

else if (city === "salem") {
    result.innerHTML = `
        <h3>City: Salem</h3>
        <p><b>Temperature:</b> 32°C</p>
        <p><b>Humidity:</b> 68%</p>
        <p><b>Condition:</b> Partly Cloudy</p>
    `;
}
    else {
        result.innerHTML = `
            <h3>City Not Found</h3>
            <p>Please enter a valid city name</p>
        `;
    }
}

