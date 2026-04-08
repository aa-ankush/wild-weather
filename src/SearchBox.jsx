import React from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./searchBox.css";

const SearchBox = ({ updateInfo }) => {
  let [city, setCity] = React.useState("");
  let [error, setError] = React.useState(false);

  const API_KEY = "e649bb84b7c02f919253cd07461c7fc4";
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";

  let fetchWeather = async () => {
    try {
      
      let response = await fetch(
        `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`,
      );
      let data = await response.json();

      
      if (response.ok) {
        let result = {
          city: data.name,
          feelslike: data.main.feels_like,
          temp: data.main.temp,
          tempMin: data.main.temp_min,
          tempMax: data.main.temp_max,
          humidity: data.main.humidity,
          weather: data.weather[0].description,
        };
        return result;
      } else {
        
        throw new Error(data.message);
      }
    } catch (err) {
   
      throw err;
    }
  };

  let handleChange = (e) => {
    setCity(e.target.value);
    if (error) setError(false); 
  };

  let handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError(false); 
      let info = await fetchWeather();
      updateInfo(info);
      setCity(""); 
    } catch (err) {
      setError(true);
      console.error("Fetch Error:", err);
    }
  };

  return (
    <div className="search-box">
      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
          error={error} 
        />
        <br />
        <br />
        <Button variant="contained" type="submit">
          Search
        </Button>
        <br />
        <br />
        {error && (
          <p style={{ color: "red", fontWeight: "bold" }}>
            No such place exists in our records!
          </p>
        )}
      </form>
    </div>
  );
};

export default SearchBox;
