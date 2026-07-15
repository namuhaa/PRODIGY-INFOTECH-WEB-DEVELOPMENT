function getWeather() {
    const city = document.getElementById("city").value;
    const result = document.getElementById("result");

    if(city === ""){
        result.innerHTML = "Please enter a city name";
        return;
    }

    result.innerHTML = `
        <h3>${city}</h3>
        <p>Temperature: 30°C</p>
        <p>Weather: Clear Sky</p>
        <p>Humidity: 65%</p>
        <p>Wind Speed: 10 km/h</p>
    `;
}