import React from 'react'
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
const getTimings=async ()=>{
  const data = await axios.get("https://api.aladhan.com/v1/timingsByCity?city=tunis&country=tunisia&method=8");
  setTimings(data.data.data.timings);
  console.log(data.data.data.timings);
  
};
useEffect(()=>{
  getTimings();
},[]);
const [timings,setTimings] = useState([
  {Fajr: "04:40"},
  {Dhuhr: "12:30"},
  {Asr: "16:00"},
  {Maghrib: "18:30"},
  {Isha: "21:00"}
]);

   const handleChange = (event) => {
    setAge(event.target.value);
  };
  return (
 <>
 
 <Grid container>
  <Grid xs={6}>
<div>
  <h2> 4:20 |  12 aout 2025 </h2>
  <h1> tounise</h1>
</div>
  </Grid>
  <Grid xs={6}>
<div>
  <h2>le date  </h2>
  <h1> 00:22:4</h1>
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
        style={{ background:"white"}}
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value="20"
          label="Age"
          onChange={handleChange}
        >
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </FormControl>
</Stack>
 </>
  )
}