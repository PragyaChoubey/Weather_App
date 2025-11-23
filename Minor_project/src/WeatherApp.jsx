import React, { useState } from 'react'
import SearchBox from './searchBox'
import InfoBox from './InfoBox'

const WeatherApp = () => {

 let [weatherInfo,setWeatherInfo]   = useState({
    city:"Delhi",
  feelsLike:39.09,
  humidity:48,
  tem:34.63,
  tempMax:34.63,
  tempMin:34.63,
  weather:"broken clouds",
 })

 let updateInfo = (newInfo)=>{
   setWeatherInfo(newInfo)
 }

  return (
    <div style={{textAlign:"center"}}>
      <h2>Weather App by Delta</h2>
      <SearchBox updateInfo={updateInfo}/>
        <InfoBox info={weatherInfo}/>
    </div>
  )
}

export default WeatherApp
