import React, { useEffect, useState } from 'react'
import clear from '../assets/clear.png'
import drizzle from '../assets/drizzle.png'
import cloud from '../assets/cloud.png'
import humidity from '../assets/humidity.png'
import rain from '../assets/rain.png'
import snow from '../assets/snow.png'
import wind from '../assets/wind.png'

const WeatherSearch = () => {
  const [input, setInput] = useState('')
  const [weatherData, setWeatherData] = useState(null)

  const search = async (city) => {
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${import.meta.env.VITE_APP_ID}`
      const response = await fetch(url)
      const data = await response.json()
      if (data.cod === 200) {
        setWeatherData(data)
      } else {
        alert('City not found!')
      }
    } catch (error) {
      console.error('Error fetching weather data:', error)
    }
  }

  const handleSearch = () => {
    if (input.trim() === '') {
      alert('Please enter a city name')
    } else {
      search(input.trim())
    }
  }

  useEffect(() => {
    search('London')
  }, [])

  const getWeatherIcon = (main) => {
    switch (main) {
      case 'Clear': return clear
      case 'Clouds': return cloud
      case 'Rain': return rain
      case 'Drizzle': return drizzle
      case 'Snow': return snow
      default: return clear
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-200 p-4">
      <div className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 rounded-2xl shadow-2xl p-6 w-full max-w-md flex flex-col">
        <div className="flex mb-6">
          <input 
            className="flex-grow rounded-l-lg border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            type="text" 
            placeholder="Enter city" 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
          />
          <button 
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 rounded-r-lg transition"
            onClick={handleSearch}
          >
            Search
          </button>
        </div>

        {weatherData ? (
          <div className="text-center flex-1 flex flex-col justify-between">
            
            <p className="text-2xl font-bold mb-3 capitalize">{weatherData.name}</p>
            
            <img 
              src={getWeatherIcon(weatherData.weather[0].main)} 
              alt={weatherData.weather[0].main} 
              className="w-24 h-24 mx-auto mb-4" 
            />

            <p className="text-3xl font-semibold mb-1">
              {(weatherData.main.temp - 273.15).toFixed(1)} °C
            </p>

            <p className="capitalize text-gray-900 font-medium mb-4">
              {weatherData.weather[0].description}
            </p>

        
            <div className="flex justify-around items-center mt-6 bg-white/20 rounded-xl p-4">
              <div className="flex items-center gap-2">
                <img src={humidity} alt="Humidity" className="w-8 h-8"/>
                <p className="text-white">{weatherData.main.humidity}%</p>
              </div>
              <div className="flex items-center gap-2">
                <img src={wind} alt="Wind" className="w-8 h-8"/>
                <p className="text-white">{weatherData.wind.speed} m/s</p>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-center text-white">Search for a city to see its weather details</p>
        )}
      </div>
    </div>
  )
}

export default WeatherSearch
