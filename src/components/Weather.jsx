import React, { useEffect, useState } from "react";
import "./Weather.css";
import searchIcon from "../assets/search.png";
import clearImg from "../assets/clear.png";
import humidity from "../assets/humidity.png";
import wind from "../assets/wind.png";

const Weather = () => {
  const [data, setData] = useState(null);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("Dehradun");

  useEffect(() => {
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=4ca6e7dc0e6383f883f42caa669d0391`
    )
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.error(err));
  }, [city]);

  const handleSearch = () => {
    if (search.trim() !== "") {
      setCity(search);
      setSearch("");
    }
  };
  return (
    <div className="box">
      <div className="weather-box">
        <div className="input-box">
          <input
            type="text"
            className="search"
            placeholder="Enter City"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={handleSearch}>
            <img src={searchIcon} alt="search icon" className="search-img" />
          </button>
        </div>
        {data ? (
          <>
            <div className="temperature">
              <div className="temp-img">
                <img src={clearImg} alt="" className="clearImg" />
                <p className="temp">{Math.round(data.main.temp - 273)}°C</p>
                <p className="city">{data.name}</p>
              </div>
            </div>
            <div className="extra-details">
              <div className="humidity">
                <h3>Humidity</h3>
                <img src={humidity} alt="" className="humidity-img" />
                <p>{Math.round(data.main.humidity)}%</p>
              </div>
              <div className="wind-speed">
                <h3>Wind Speed</h3>
                <img src={wind} alt="" className="wind-img" />
                <p>{Math.round(data.wind.speed)} Km/hr</p>
              </div>
            </div>
          </>
        ) : (
          <p>Loading weather...</p>
        )}
      </div>
    </div>
  );
};

export default Weather;
