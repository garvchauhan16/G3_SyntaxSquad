// filepath: /hackthon/hackthon/script.js

// Function to handle the search functionality
function searchLocation() {
    const locationInput = document.getElementById('locationInput').value;
    if (!locationInput) {
        alert('Please enter a location');
        return;
    }

    // Fetch air quality data
    fetchAirQuality(locationInput);
    // Fetch water conservation data
    fetchWaterConservation(locationInput);
    // Fetch tree information
    fetchTreeInformation(locationInput);
}

// Function to fetch air quality data
function fetchAirQuality(location) {
    // Simulated API call for air quality data
    const airQualityData = {
        location: location,
        aqi: Math.floor(Math.random() * 100), // Random AQI for demonstration
        status: 'Good' // Placeholder status
    };

    document.getElementById('airValue').innerText = airQualityData.aqi;
    document.getElementById('airStatus').innerText = `Status: ${airQualityData.status} – Outdoor activities are safe.`;
}

// Function to fetch water conservation data
function fetchWaterConservation(location) {
    // Simulated API call for water conservation data
    const waterData = {
        dailyGoal: 120, // Placeholder daily goal
        savedToday: Math.floor(Math.random() * 100) // Random saved water for demonstration
    };

    document.getElementById('waterSaved').innerText = `Saved today: ${waterData.savedToday}L`;
}

// Function to fetch tree information
function fetchTreeInformation(location) {
    // Simulated API call for tree information
    const treeData = {
        count: Math.floor(Math.random() * 50) // Random tree count for demonstration
    };

    document.getElementById('treeCount').innerText = `Nearby Trees: ${treeData.count}`;
}

// Event listener for the search button
document.getElementById('searchButton').addEventListener('click', searchLocation);