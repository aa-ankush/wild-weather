import React from 'react'
import Card from "@mui/material/Card";

import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";

import Typography from "@mui/material/Typography";
import "./searchBox.css";

const InfoBox = ({ info }) => {
  let rain_url =
    "https://images.unsplash.com/photo-1519692933481-e162a57d6721?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  let winter_url =
    "https://images.unsplash.com/photo-1453306458620-5bbef13a5bca?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  let summer_url =
    "https://plus.unsplash.com/premium_photo-1733306531071-087c077e1502?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  // Define logic for background color
  const getBackgroundColor = () => {
    if (info.humidity > 80) return "#e3f2fd"; // Light Blue for Rain
    if (info.temp > 15) return "#fff9c4"; // Light Yellow for Summer
    return "#f5f5f5"; // Light Grey/White for Winter
  };

  return (
    <div className="infoBox">
      <br />
      <br />
      <div className="infoBox-content">
        <Card sx={{ maxWidth: 345,
          backgroundColor: getBackgroundColor(), // Dynamic Background
            transition: "background-color 0.5s ease" // Smooth transition
        }}>
          <CardMedia
            sx={{ height: 140 }}
            image={
              info.humidity > 80
                ? rain_url
                : info.temp > 15
                  ? summer_url
                  : winter_url
            }
            title="green iguana"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary" }}
              component={"span"}
            >
              <p>Temperature: {info.temp}°C</p>
              <p>Min Temperature: {info.tempMin}°C</p>
              <p>Max Temperature: {info.tempMax}°C</p>
              <p>Humidity: {info.humidity}%</p>
              <p>
                The Weather can be described as:{" "}
                <span
                  style={{
                    fontWeight: "bold",
                    fontStyle: "italic",
                    color: "black",
                  }}
                >
                  {info.weather}
                </span>{" "}
                and feels{" "}
                <span
                  style={{
                    fontWeight: "bold",
                    fontStyle: "italic",
                    color: "black",
                  }}
                >
                  {info.feelslike}°C
                </span>
              </p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default InfoBox
