import React, { use } from 'react'
import Grid from '@mui/material/GridLegacy';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Prayer from './Prayer';
import Select from '@mui/material/Select';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import { colors } from '@mui/material';
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';


export default function mainContent() {

const [timings,setTimings] = useState([
  {Fajr: "04:40"},
  {Dhuhr: "12:30"},
  {Asr: "16:00"},
  {Maghrib: "18:30"},
  {Isha: "21:00"}
]);
// Initialize time state
const [time ,setTime]=useState("00:00");
  const updateTime = () => {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    setTime(`${hours}:${minutes}`);
  };
// Update time every 1 seconds
  useEffect(() => {
    const interval = setInterval(updateTime, 1000);
    updateTime(); // Initial call to set the time immediately
    return () => clearInterval(interval); // Cleanup on unmount
  }, []);


  // Initialize date state
  const [date, setDate]=useState("");
  
  const [selectcity , setSelectcity]=useState({ displayname: "tunisia" , apiname: "tunisia" });

  const handleChange = (event) => {
    setSelectcity(event.target.value);
    
  };


const getTimings=async ()=>{
  const data = await axios.get(`https://api.aladhan.com/v1/timingsByCity?city=tunis&country=${selectcity.apiname}&method=8`);
  setTimings(data.data.data.timings);
  setDate(data.data.data.date.readable); 
  console.log(data.data.data.date.timings);
  
};

useEffect(()=>{
  getTimings();
},[selectcity]);
    
const availableCities = [
  { displayname: "Tunis", apiname: "Tunis" },
  { displayname: "Ariana", apiname: "Ariana" },
  { displayname: "Ben Arous", apiname: "Ben Arous" },
  { displayname: "Manouba", apiname: "Manouba" },
  { displayname: "Nabeul", apiname: "Nabeul" },
  { displayname: "Zaghouan", apiname: "Zaghouan" },
  { displayname: "Bizerte", apiname: "Bizerte" },
  { displayname: "Béja", apiname: "Beja" },
  { displayname: "Jendouba", apiname: "Jendouba" },
  { displayname: "Kef", apiname: "Le Kef" },
  { displayname: "Siliana", apiname: "Siliana" },
  { displayname: "Kairouan", apiname: "Kairouan" },
  { displayname: "Kasserine", apiname: "Kasserine" },
  { displayname: "Sidi Bouzid", apiname: "Sidi Bouzid" },
  { displayname: "Sousse", apiname: "Sousse" },
  { displayname: "Monastir", apiname: "Monastir" },
  { displayname: "Mahdia", apiname: "Mahdia" },
  { displayname: "Sfax", apiname: "Sfax" },
  { displayname: "Gafsa", apiname: "Gafsa" },
  { displayname: "Tozeur", apiname: "Tozeur" },
  { displayname: "Kebili", apiname: "Kebili" },
  { displayname: "Gabes", apiname: "Gabes" },
  { displayname: "Medenine", apiname: "Medenine" },
  { displayname: "Tataouine", apiname: "Tataouine" }
];

const [prayernext, setPrayerNext] = useState("");
//time to prayer
const [timeless, setTimeless] = useState();

const timeStringToMinutes = (timeStr) => {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
};

const calculateTimeless = () => {
  if (!timings || !timings.Fajr || !time) return;

  const now = timeStringToMinutes(time);
  const fajr = timeStringToMinutes(timings.Fajr);
  const dhuhr = timeStringToMinutes(timings.Dhuhr);
  const asr = timeStringToMinutes(timings.Asr);
  const maghrib = timeStringToMinutes(timings.Maghrib);
  const isha = timeStringToMinutes(timings.Isha);

  let diffMinutes;

  if (fajr <= now && now < dhuhr) {
    diffMinutes = dhuhr - now;
    setPrayerNext("Dhuhr");
  } else if (dhuhr <= now && now < asr) {
    diffMinutes = asr - now;
    setPrayerNext("Asr");
  } else if (asr <= now && now < maghrib) {
    diffMinutes = maghrib - now;
    setPrayerNext("Maghrib");
  } else if (maghrib <= now && now < isha) {
    diffMinutes = isha - now;
    setPrayerNext("Isha");
  } else {
    // If it's after Isha, calculate time until next Fajr
    diffMinutes = fajr + 24 * 60 - now;
    setPrayerNext("Fajr");
  }

  setTimeless(diffMinutes);
};
useEffect(() => {
  calculateTimeless();
}, [timings, time]);


  return (
 <>
 
 <Grid container>
  <Grid xs={6}>
<div>
  <h2>   {selectcity.displayname}</h2>
  <h2>  next prayer is {prayernext} after </h2>
</div>
  </Grid>
  <Grid xs={6}>
<div>
  <h2>{date}|{time}</h2>
  <h1 > {Math.floor(timeless/60)}:{(timeless%60).toString().padStart(2, '0')} </h1>
</div>
  </Grid>
 </Grid>
<Divider  style={{borderColor:"white", opacity:0.1}}/>


<Stack direction="row" justifyContent={"space-around"} style={{marginTop:"50px"}}> 
  <Prayer  name= "Fajr" time={timings.Fajr}  img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIxtAXeYx1KS5TVCt-loW9A_7EBLwXRxeMow&s"/>
  <Prayer  name="Dhuhr" time={timings.Dhuhr} img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIxtAXeYx1KS5TVCt-loW9A_7EBLwXRxeMow&s"/>
  <Prayer  name="Asr" time={timings.Asr} img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIxtAXeYx1KS5TVCt-loW9A_7EBLwXRxeMow&s"/>
  <Prayer  name="Maghrib" time={timings.Maghrib} img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIxtAXeYx1KS5TVCt-loW9A_7EBLwXRxeMow&s"/>
  <Prayer  name="Isha" time={timings.Isha} img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIxtAXeYx1KS5TVCt-loW9A_7EBLwXRxeMow&s"/>
</Stack>
<Stack direction={'row'} justifyContent={'center'} style={{marginTop:"50px"}}>
      <FormControl style={{width:"20%"}} >
        <InputLabel id="demo-simple-select-label"><span  style={{color:"white"}}>city</span></InputLabel>
        <Select
        style={{ color:"white"}}
          labelId="demo-simple-select-label"
          id="demo-simple-select"
        
          label="cit"
          onChange={handleChange}
        >
          {availableCities.map(city=>{
            return <MenuItem value={city} key={city.apiname}>{city.displayname}</MenuItem>
          })}
        </Select>
      </FormControl>
</Stack>
 </>  
  )
}