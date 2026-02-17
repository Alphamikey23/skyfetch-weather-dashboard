// Your OpenWeatherMap API Key
const API_KEY = '66e02e0d72f67b0efc4d21416096df71';  // Replace with your actual API key
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Function to fetch weather data
// function getWeather(city) {
//     // Build the complete URL
//     const url = `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`;
    
//     // Make API call using Axios
//     axios.get(url)
//         .then(function(response) {
//             // Success! We got the data
//             console.log('Weather Data:', response.data);
//             displayWeather(response.data);
//         })
//         .catch(function(error) {
//             // Something went wrong
//             console.error('Error fetching weather:', error);
//             document.getElementById('weather-display').innerHTML = 
//                 '<p class="loading">Could not fetch weather data. Please try again.</p>';
//         });
// }


async function getWeather(city) {
    const url = `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        const response = await axios.get(url);
        console.log('Weather Data:', response.data);
        displayWeather(response.data);
    } catch (error) {
        showError();
}}

// Function to display weather data
function displayWeather(data) {
    // Extract the data we need
    const cityName = data.name;
    const temperature = Math.round(data.main.temp);
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;
    
    // Create HTML to display
    const weatherHTML = `
        <div class="weather-info">
            <h2 class="city-name">${cityName}</h2>
            <img src="${iconUrl}" alt="${description}" class="weather-icon">
            <div class="temperature">${temperature}°C</div>
            <p class="description">${description}</p>
        </div>
    `;
    
    // Put it on the page
    document.getElementById('weather-display').innerHTML = weatherHTML;
}

// Call the function when page loads
// getWeather('Bengaluru');


function showError(message) {
    // TODO: Create HTML for error message
    // Suggestion: Use a red/orange color scheme
    // Include an emoji like ❌ or ⚠️
    
    // TODO: Display in #weather-display div
    const errorHTML = `
    <div class="error-message">
        <!-- Icon or emoji -->
        <!-- Error heading -->
        <!-- Error description -->
    </div>
`;
}


// Event listener on search button
// TODO: Get references to HTML elements
const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
console.log(cityInput.value,cityInput.value.trim());


// TODO: Add click event listener to search button
searchBtn.addEventListener('click', function() {
    // Get city name from input
    if(cityInput.value.trim() === "") {
        console.log("Please enter the city");
    }
    else {
        getWeather(cityInput.value.trim());

    }
    
    // Validate it's not empty
    //console.log(cityInput.value);
    // Call getWeather(city)
});

// BONUS TODO: Add enter key support
cityInput.addEventListener('keypress', function(event) {
    // Check if Enter key was pressed (event.key === 'Enter')
    if(event.key === 'Enter') {
        getWeather(cityInput.value);
    }
    // Trigger the same search logic
});


document.getElementById('weather-display').innerHTML = `
    <div class="welcome-message">
        <!-- TODO: Add welcome text -->
        Enter a city name to get started!
    </div>
`;