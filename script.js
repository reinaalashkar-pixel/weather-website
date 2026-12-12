var weatherResult;
var weatherTypes = ["Sunny", "Rainy", "Cloudy", "Stormy", "Snowy"];
var savedWeather = {};

function start() 
{
    var button = document.getElementById("searchButton");

    button.addEventListener("click", generateWeather, false);

    weatherResult = document.getElementById("weatherResult");
}

function generateWeather()
{
    document.querySelector("form").style.display = "none";
    document.querySelector("h2").style.display = "none";

    var country = document.getElementById("country").value.toLowerCase();

    if (savedWeather[country]) 
    {
        showWeather(savedWeather[country], country);
    }

    else 
    {
        var randomWeather =
        weatherTypes[Math.floor(Math.random() * weatherTypes.length)];

        var temperature;

        if (randomWeather == "Snowy") 
        {
            temperature = Math.floor(-10 + Math.random() * 10);
        }

        else if (randomWeather == "Rainy") 
        {
            temperature = Math.floor(7 + Math.random() * 10);
        }

        else if (randomWeather == "Cloudy") 
        {
            temperature = Math.floor(18 + Math.random() * 10);
        }

        else if (randomWeather == "Sunny") 
        {
            temperature = Math.floor(25 + Math.random() * 10);
        }

        else if (randomWeather == "Stormy") 
        {
            temperature = Math.floor(6 + Math.random() * 10);
        }

        else 
        {
            temperature = Math.floor(10 + Math.random() * 25);
        }

        var weatherData = 
        {
            weather: randomWeather,

            temperature: temperature,

            wind: Math.floor(5 + Math.random() * 40),

            humidity: Math.floor(30 + Math.random() * 60)
        };

        savedWeather[country] = weatherData;

        showWeather(weatherData, country);
    }
}

function showWeather(data, country) 
{
    var video = document.getElementById("weatherVideo");

    if(data.weather == "Rainy")
    {
        video.src = "Background videos/rain.mp4";
    }

    else if(data.weather == "Sunny")
    {
        video.src = "Background videos/sunny.mp4";
    }

    else if(data.weather == "Cloudy")
    {
        video.src = "Background videos/cloudy.mp4";
    }

    else if(data.weather == "Snowy")
    {
        video.src = "Background videos/snow.mp4";
    }

    else if(data.weather == "Stormy")
    {
        video.src = "Background videos/storm.mp4";
    }

    video.load();
    video.play();

    weatherResult.innerHTML =
        "<div class='weatherBox'>" +

        "<h2>" + country.toUpperCase() + "</h2>" +

        "<div class='weatherItem'>" +
        "Weather: " + data.weather +
        "</div>" +

        "<div class='weatherItem'>" +
        "Temperature: " + data.temperature + "°C" +
        "</div>" +

        "<div class='weatherItem'>" +
        "Wind Speed: " + data.wind + " km/h" +
        "</div>" +

        "<div class='weatherItem'>" +
        " Humidity: " + data.humidity + "%" +
        "</div>" +

        "</div>";
}

window.addEventListener("load", start, false);