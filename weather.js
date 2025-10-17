#!/usr/bin/env node //shebang

require("dotenv").config()
const axios = require("axios")
const {Command} = require("commander")

const program = new Command()
program
.version("1.0.0")
.description("This is the simple Command Line Tool for the weather Info")
.option("-c,--city <type>","city name to fetch the weather from").parse(process.argv)

const options = program.opts();
const city = options.city
if(!city){
    console.log("Enter the City Name using the -c or --city flag"
    )
    process.exit(1)
}

const getWeather = async(city)=>{
    try{
        const api_key = process.env.API_KEY
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`
        const response = await axios.get(url)
        const weatherData = {
            city: response.data.name,
            temp: response.data.main.temp,
            condition:response.data.weather[0].description
        }
        return weatherData
    }catch(e){
        console.log("Error Featching Weather",e.response?.data?.message || e.message)
    }
}

const weather = async()=>{
    const data = await getWeather(city)
    console.log(`Weather in ${data.city}:${data.temp}Celsius,${data.condition}`)
}
weather();
