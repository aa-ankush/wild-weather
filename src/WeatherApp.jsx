import React from 'react'
import { useState } from 'react';
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import "./searchBox.css";
const WeatherApp = () => {
const [weatherinfo, setWeatherInfo] = useState({
  city: "jaipur",
  feelslike: 24.34,
  temp: 35.05,
  tempMin: 30.05,
  tempMax: 40.05,
  humidity: 47,
  weather: "haze",
});

let updateInfo = (result) => {
    setWeatherInfo(result);
}

  return (
    <div className='container' style={{ textAlign: "center" }}>
      <h2>Weather App</h2>
      <SearchBox  updateInfo={updateInfo}/>
      <InfoBox info ={weatherinfo}/>
    </div>
  );
}

export default WeatherApp
