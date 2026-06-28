// Replace with your OpenWeatherMap API Key
const apiKey = "da200e68761fa0cecbc4c6b70e9a2216";

async function getWeather() {

    const city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        console.log("Fetching weather...");
        console.log(url);

        const response = await fetch(url);

        const data = await response.json();

        console.log(data);

        // Check for API errors
        if (response.status !== 200) {
            alert(data.message);
            return;
        }

        // Show weather card
        document.getElementById("weather").style.display = "block";

        // City Name
        document.getElementById("cityName").innerHTML =
            `${data.name}, ${data.sys.country}`;

        // Temperature
        document.getElementById("temp").innerHTML =
            `${data.main.temp} °C`;

        // Weather Condition
        document.getElementById("condition").innerHTML =
            `Condition: ${data.weather[0].main}`;

        // Humidity
        document.getElementById("humidity").innerHTML =
            `Humidity: ${data.main.humidity}%`;

        // Weather Icon
        document.getElementById("icon").src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    } catch (error) {

        console.error(error);

        alert("Something went wrong. Please check your internet connection or API key.");

    }
}