import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import "./InfoBox.css"
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';




export default function InfoBox({info}){
const  INIT_URL ="https://imgs.search.brave.com/GnxT-u04H0U93aKf3R0t12qRHzC2He_s2vYLR1VZcaU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMucGV4ZWxzLmNv/bS9waG90b3MvNjQy/MzA5NC9wZXhlbHMt/cGhvdG8tNjQyMzA5/NC5qcGVnP2F1dG89/Y29tcHJlc3MmY3M9/dGlueXNyZ2ImZHBy/PTEmdz01MDA"
const  HOT_url  ="https://imgs.search.brave.com/9WUn9EoadiyeYaCfw--Nx0dOaRTOlMdCCxrJgbp6rH8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvODcw/NDc4MTc2L3Bob3Rv/L3N1bnNldC1vbi10/aGUtZGVzZXJ0LWF0/LXVhZS5qcGc_cz02/MTJ4NjEyJnc9MCZr/PTIwJmM9MVRnaTZF/ZkQ4RG5wS3V4SEJf/QWFMQUl1bnVoNW5F/TlU1aGdmQVFOYWtT/ST0";
const  COLD_url  ="https://imgs.search.brave.com/Ldrbjx9Boydcatx7SniBTKEUTNb3-4SThqzHSnHaTr4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTU3/NTExOTg4L3Bob3Rv/L2Zyb3plbi10aGVy/bW9tZXRlci1uZWFy/LXllbGxvd2tuaWZl/LmpwZz9zPTYxMng2/MTImdz0wJms9MjAm/Yz12aU1Td2lBblR6/ak56VnN2U2lIOUtE/UkZwQ2VqVi1tN3o4/dVlDNUFQb0dVPQ";
const  RAINY_url="https://imgs.search.brave.com/WdNiKhdmLkqPAbY31nXAo-y0t40Mu048SFvWSUSUSvM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTMx/MzExMDQ5My9waG90/by9zdG9ybXktY2xv/dWRzLWFuZC10b3Jy/ZW50aWFsLXJhaW4u/anBnP3M9NjEyeDYx/MiZ3PTAmaz0yMCZj/PUVIM3pEeExBMVo4/MDZDR3lEZ0IxOWFN/REhpakxhNHp2dTY0/cWtnUU53LXc9";


 return (
<div className="infobox">
    

    <div className="card">
     <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={info.humidity > 80 ? RAINY_url : info.temp > 15 ? HOT_url : COLD_url}
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {info.city}{info.humidity > 80 ?<ThunderstormIcon/> : info.temp > 15 ? < SunnyIcon/> : <AcUnitIcon/>}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary'  }} component={'span'}>
           <p id="para"> Temperature = {info.temp}&deg;C</p>
           <p id="para"> Humidity    = {info.humidity}%</p>
           <p id="para"> Min Temp    = {info.tempMin-2}&deg;C</p>
           <p id="para"> Max Temp    = {info.tempMax+4}&deg;C</p>
           <p id="para"> The Weather can be described as <b>{info.weather}</b> and feelslike    = {info.feelsLike}&deg;C</p>

           
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
    </div>

</div>



 )

}