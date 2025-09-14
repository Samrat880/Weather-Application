document.addEventListener('DOMContentLoaded', ()=> {
    const cityInput = document.getElementById("city-input");
    const getWeatherBtn = document.getElementById("get-weather-btn");
    const weatherInfo = document.getElementById("weather-info");
    const cityNameDisplay = document.getElementById("city-name");
    const temperatureDisplay = document.getElementById("temperature");
    const descriptionDisplay = document.getElementById("description");
    const errorMessage = document.getElementById("error-message");

    getWeatherBtn.addEventListener('click',async () => {
        const city = cityInput.value.trim()
        if (!city) return;

        // it may throw an error



        try {
           const weatherData = await fetchWeatherData(city)
           displayWeatherData(weatherData)
        } catch (error) {
            showError()
        }

    })

    async function fetchWeatherData(city){
        const url = `https://wttr.in/${city}?format=j1`;

        const response = await fetch(url); 
        console.log(typeof response)
        console.log("Response ", response)

        if (!response.ok) {
            throw new Error("City not found");
            
        }

        const data = await response.json()
        return data
    }

    function displayWeatherData(Data) {
        console.log(Data);

        const { nearest_area, current_condition } = Data;
        cityNameDisplay.textContent = nearest_area[0].areaName[0].value;
        temperatureDisplay.textContent = `${current_condition[0].temp_C} °C`;
        descriptionDisplay.textContent = current_condition[0].weatherDesc[0].value;
    
        // unlock the display
        weatherInfo.classList.remove('hidden')
        errorMessage.classList.add('hidden')
    }

    function showError() {
        weatherInfo.classList.remove('hidden')
        errorMessage.classList.remove('hidden')
    }
})