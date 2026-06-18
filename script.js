const apiKey = "72a779a962e017e5a00d59c0a77efbba";

const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchbox = document.querySelector(".search input");
const searchbtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");


async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

if (!response.status == 404){
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
}else{
    var data = await response.json();

   if (response.status == 404) {
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
    return;
}

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".Wind").innerHTML = data.wind.speed + " km/h";


    if(data.weather[0].main == "Clouds"){
        weatherIcon.src = "images/Clouds.png";
    }

    else if(data.weather[0].main == "Clear"){
        weatherIcon.src = "images/Clear.png";
    }

    else if(data.weather[0].main == "Rain"){
        weatherIcon.src = "images/Rain.png";
    }

    else if(data.weather[0].main == "Drizzle"){
        weatherIcon.src = "images/Drizzle.png"; 
    }
    else if(data.weather[0].main == "Mist"){
       weatherIcon.src = "images/Mist.png";
    }

    else if(data.weather[0].main == "search"){
       searchIcon.src = "search.png";
    }

    document.querySelector(".weather").style.display = "block";
}


    var data = await response.json();




    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".Wind").innerHTML = data.wind.speed + " km/h";


    if(data.weather[0].main == "Clouds"){
        weatherIcon.src = "images/Clouds.png";
    }

    else if(data.weather[0].main == "Clear"){
        weatherIcon.src = "images/Clear.png";
    }

    else if(data.weather[0].main == "Rain"){
        weatherIcon.src = "images/Rain.png";
    }

    else if(data.weather[0].main == "Drizzle"){
        weatherIcon.src = "images/Drizzle.png"; 
    }
    else if(data.weather[0].main == "Mist"){
       weatherIcon.src = "images/Mist.png";
    }

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
}

searchbtn.addEventListener("click", () => {
    checkWeather(searchbox.value);
});

