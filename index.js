
const inputBox = document.querySelector("#input-box")
const weatherTemp = document.querySelector(".temperature")
const wind = document.querySelector(".wind")
const chanceRain = document.querySelector(".chanceRain")
const dayOneStats = document.querySelector(".one")
const dayTwoStats = document.querySelector(".two")
const dayThreeStats = document.querySelector(".three")
const dayFourStats = document.querySelector(".four")
const dayIndices = [8, 16, 24, 32];
const apiKey ="d13ed7b604d52712855c0ae679e4896e"
const daysDivs = document.querySelectorAll(".forecast .day")

let cityName 
let fetchName 


document.addEventListener("keypress", function(e){
    if (e.key === "Enter"){
        fetchName = inputBox.value.toLowerCase()
        console.log(fetchName)
        cityName = capitalize(inputBox.value)
        inputBox.value = cityName

        const displayName = document.querySelector("#city-display");
        displayName.textContent = cityName;
        inputBox.style.display = "none"; 
        getweather()
        Forecast()

    }
})

async function getweather() {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${fetchName}&appid=${apiKey}&units=metric`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    weatherTemp.textContent = Math.floor(result.main.temp)+"°"
    wind.textContent = Math.floor(result.wind.speed)+"mph"
    chanceRain.textContent = Math.floor(Math.random()*75)+"%"
    console.log(result);
  } catch (error) {
    console.error(error.message);
  }
}
async function Forecast() {
  const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${fetchName}&appid=${apiKey}&units=metric`;
  try {
    const forecastResponse = await fetch(forecastUrl);
    if (!forecastResponse.ok) {
      throw new Error(`Response status: ${forecastResponse.status}`);
    }

    const forecastresult = await forecastResponse.json();
    const mintemp0 = Math.floor(forecastresult.list[8].main.temp_min)
    const maxtemp0 = Math.floor(forecastresult.list[8].main.temp_max)
    let day1 = `${mintemp0} / ${maxtemp0} `
    dayOneStats.textContent = day1

    const mintemp2 = Math.floor(forecastresult.list[16].main.temp_min)
    const maxtemp2 = Math.floor(forecastresult.list[16].main.temp_max)
    let day2 = `${mintemp2} / ${maxtemp2} `
    dayTwoStats.textContent = day2

    const mintemp3 = Math.floor(forecastresult.list[24].main.temp_min)
    const maxtemp3 = Math.floor(forecastresult.list[24].main.temp_max)
    let day3 = `${mintemp3} / ${maxtemp3} `
    dayThreeStats.textContent = day3

    const mintemp4 = Math.floor(forecastresult.list[32].main.temp_min)
    const maxtemp4 = Math.floor(forecastresult.list[32].main.temp_max)
    let day4 = `${mintemp4} / ${maxtemp4} `
    dayFourStats.textContent = day4

    dayIndices.forEach((index, i) =>{
        const weatherMain = forecastresult.list[index].weather[0].main;
        const icon = getWeatherIcon(weatherMain)

        daysDivs[i].children[0].textContent = icon
        const dateString = forecastresult.list[index].dt_txt;
        const date = new Date(dateString);

         const dayName = i === 0
        ? "TOM"
        : date.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase();
        daysDivs[i].children[2].textContent = dayName;
        
    })
    console.log(forecastresult);
  } catch (error) {
    console.error(error.message);
  }
}

function capitalize(name){
let firstLetter = name.slice(0,1)
let restName = name.slice(1,name.length)
let capitalizeFirst= firstLetter.toUpperCase()
let restNameLower = restName.toLowerCase()
let completeName = capitalizeFirst+restNameLower
return completeName
}


function getWeatherIcon(weatherMain) {
  switch (weatherMain) {
    case "Clear":
      return "☀️";
    case "Clouds":
      return "☁️";
    case "Rain":
      return "🌧️";
    case "Drizzle":
      return "🌦️";
    case "Thunderstorm":
      return "⛈️";
    case "Snow":
      return "❄️";
    case "Mist":
    case "Fog":
    case "Haze":
      return "🌫️";
    default:
      return "❓"; // fallback for unknown types
  }
}

