import SearchBox from "./SearchBox"
import InfoBox from "./infoBox"
import {useState} from "react"

export default function WeatherApp(){
const [weatherInfo, setWeatherInfo] = useState({
    city : "siwan" ,
    feelsLike: 39.58,
    humidity: 16,
    temp: 41.05,
    tempMax: 41.05,
    tempMin: 41.05,
    weather: "clear sky"
})

let updateInfo = (newInfo)=> {
    setWeatherInfo(newInfo);
}







    return(
        
<div style={{textAlign: "center"}}>
    <h2>WEATHER APP  </h2>
    <SearchBox updateInfo={updateInfo}/>
    <InfoBox  info={weatherInfo}/>
</div>

    )
}