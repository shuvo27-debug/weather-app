const apiKey = '8a3756d9d5213054dcd3680ba7a5e5fb';
const button = document.getElementById('getWeatherBtn');
const input = document.getElementById('cityInput');
const resultDiv = document.getElementById('weatherResult');

button.addEventListener('click', () => {
  const city = input.value.trim();
  if (!city) {
    resultDiv.textContent = "Please enter a city name.";
    return;
  }

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(response => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then(data => {
      const { name, main, weather } = data;
      resultDiv.innerHTML = `
        <h3>${name}</h3>
        <p>Temperature: ${main.temp} °C</p>
        <p>Humidity: ${main.humidity} %</p>
        <p>Weather: ${weather[0].description}</p>
      `;
    })
    .catch(error => {
      resultDiv.textContent = error.message;
    });
});
