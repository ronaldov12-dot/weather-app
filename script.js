async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();

    if (!city) {
        alert("Enter city name");
        return;
    }

    
    const resultDiv = document.getElementById("weatherResult");
    resultDiv.innerHTML = "<p style='opacity:0.7'>Loading weather...</p>";

    try {
        const response = await fetch(`https://wttr.in/${city}?format=j1`);
        const data = await response.json();

        const temp = data.current_condition[0].temp_C;
        const weather = data.current_condition[0].weatherDesc[0].value;
        const humidity = data.current_condition[0].humidity;

        let icon = "☀️";

        if (weather.includes("Cloud")) icon = "☁️";
        else if (weather.includes("Rain")) icon = "🌧️";
        else if (weather.includes("Sunny")) icon = "☀️";
        else if (weather.includes("Haze")) icon = "🌫️";
        else if (weather.includes("Mist")) icon = "🌁";

        changeBackground(weather);

        resultDiv.innerHTML = `
            <h2>${city}</h2>
            <div class="icon">${icon}</div>
            <p>${weather}</p>
            <p>🌡️ ${temp} °C</p>
            <p>💧 ${humidity}%</p>
        `;
    } catch (error) {
        resultDiv.innerHTML = "❌ Error fetching weather";
    }
}

function changeBackground(weather) {
    const body = document.body;

    if (weather.includes("Cloud")) {
        body.style.background = "linear-gradient(135deg, #bdc3c7, #2c3e50)";
    } else if (weather.includes("Rain")) {
        body.style.background = "linear-gradient(135deg, #4b6cb7, #182848)";
    } else if (weather.includes("Sunny")) {
        body.style.background = "linear-gradient(135deg, #f7971e, #ffd200)";
    } else if (weather.includes("Haze") || weather.includes("Mist")) {
        body.style.background = "linear-gradient(135deg, #757f9a, #d7dde8)";
    } else {
        body.style.background = "linear-gradient(135deg, #667eea, #764ba2)";
    }
}