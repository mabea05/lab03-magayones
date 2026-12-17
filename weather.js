const url = "https://api.open-meteo.com/v1/forecast" +
  "?latitude=14.6&longitude=121.0" +
  "&current=temperature_2m,relative_humidity_2m";

const getWeather = async () => {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Server error: ${res.status}`);
    const data = await res.json();
    const { temperature_2m, relative_humidity_2m } = data.current;
    console.log(`Manila temperature: ${temperature_2m}°C`);
    console.log(`Humidity: ${relative_humidity_2m}%`);
  } catch (error) {
    console.log("Sorry, we couldn't get the weather. Please check your internet connection.");
    console.log(`Details: ${error.message}`);
  }
};

getWeather();
