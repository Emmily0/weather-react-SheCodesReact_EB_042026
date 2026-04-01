import React from "react";
import axios from "axios";
import {Puff} from 'react-loader-spinner'



export default function Weather(props) {
    function handleResponse(response) {
        alert(`The weather in ${props.city} is ${response.data.temperature.current
        } °C`);
    }
    let apiKey ="a4adbd3ete0df14f5fa9050ddd7off63";
    let apiUrl =`https://api.shecodes.io/weather/v1/current?query=${props.city}&key=${apiKey}`;  
    
    axios.get(apiUrl).then(handleResponse);
    return (
        <Puff
type="Puff"
color="#00BFFF"
height={100}
width={100}
timeout={3000}
/>
    )
    
}