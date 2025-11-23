import React from 'react'
import Card from '@mui/material/Card';
// import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
// import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import LightModeIcon from '@mui/icons-material/LightMode';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import "./InfoBox.css"

const InfoBox = ({info}) => {

    let INIT_URL="https://images.unsplash.com/photo-1672226405717-697c84f48f9e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

//  let info = {
//     city:"Delhi",
//   feelsLike:39.09,
//   humidity:48,
//   tem:34.63,
//   tempMax:34.63,
//   tempMin:34.63,
//   weather:"broken clouds",
//  };

let HOT_URL="https://plus.unsplash.com/premium_photo-1711662177249-138d96f8c4d6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8aG90JTIwd2VhdGhlciUyMGltYWdlfGVufDB8fDB8fHww";
let COLD_URL="https://media.istockphoto.com/id/2158819973/photo/aerial-view-of-beas-river-by-the-pine-trees-forest-in-manali-city-of-himachal-pradesh-of-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=BS4HPdoGoy9w8CIewGNBdoB-o8sEGoiebTSB7INiMuE=";
let RAIN_URL="https://plus.unsplash.com/premium_photo-1725408051956-a6dc142169bd?q=80&w=1297&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";


  return (
    <div className='InfoBox'>
      {/* <h1>WeatherInfo -{info.weather}</h1> */}
      <div className='Card'>
      <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt="green iguana"
        height="140"
        image={info.humidity>80 ? RAIN_URL: info.tem>15 ? HOT_URL: COLD_URL}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city }{
            info.humidity>80 ? <ThunderstormIcon/>: info.tem>15 ? <LightModeIcon/>: <AcUnitIcon/>
            
          }
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary'} } component={"span"}>
          <p>Tempreture={info.tem}&deg;C</p>
          <p>Humidity={info.humidity}</p>
           <p>Min_tem={info.tempMin}&deg;C</p>
            <p>Max_tem={info.tempMax}&deg;C</p>
             <p>The weather can be described as <i>{info.weather}</i> and feels like={info.feelsLike}&deg;C</p>
        </Typography>
      </CardContent>
      {/* <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions> */}
    </Card>
    </div>
    </div>
  )
}

export default InfoBox
