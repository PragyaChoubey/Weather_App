import React, { useState } from 'react'
import "./SearchBox.css"
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
const SearchBox = ({updateInfo}) => {

let[city,setCity]=useState("")
let[error,setError]=useState(false)

let API_URL="https://api.openweathermap.org/data/2.5/weather";
let API_KEY="db279fb16b2e4555599aa1a0b8d6c185";  

let  genWeatherInfo= async()=>{
  try{
    let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`)
 let jsonResponse = await response.json();
 console.log(jsonResponse);
 let result={
  city:city,
  tem:jsonResponse.main.temp,
  tempMin: jsonResponse.main.temp_min,
  tempMax: jsonResponse.main.temp_max,
  humidity: jsonResponse.main.humidity,
  feelsLike: jsonResponse.main.feels_like,
  weather: jsonResponse.weather[0].description,
}
console.log(result);
return result;
  }catch(err){
    throw err
  }
//  let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`)
//  let jsonResponse = await response.json();
//  console.log(jsonResponse);
//  let result={
//   city:city,
//   tem:jsonResponse.main.temp,
//   tempMin: jsonResponse.main.temp_min,
//   tempMax: jsonResponse.main.temp_max,
//   humidity: jsonResponse.main.humidity,
//   feelsLike: jsonResponse.main.feels_like,
//   weather: jsonResponse.weather[0].description,
// }
// console.log(result);
// return result;
// }

}

let handleChange=(event)=>{
setCity(event.target.value)
}


let handleSubmit= async(event)=>{
    try{
      event.preventDefault("");
    console.log(city);
    setCity("");
   let newInfo = await genWeatherInfo();
   updateInfo(newInfo);
    }
    catch(err){
     setError(true)
    }
}


  return (
    <div className='SearchBox'>
      {/* <h2>Search for the weather</h2> */}
      <form onSubmit={handleSubmit}>
        <TextField id="City" label="City Name" variant="outlined" required value={city} onChange={handleChange}/>
        <br />
         <Button variant="contained" type='Submit' style={{marginTop:"2rem"}}>
        Search
      </Button>
     {error && <p>No such place exists!</p>}
      </form>
    </div>
  )
}

export default SearchBox


