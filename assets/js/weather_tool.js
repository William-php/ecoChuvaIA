import 'dotenv/config';
import {Tool} from "langchain/tools";


const apiKey = process.env.OPEN_WEATHER_MAP;    
export class WeatherTool extends Tool {
    name = "weather_tool";
    description = 
        "Retornar a quantidade de chuva em mm para uma determinada cidade nos próximos 3 dias";

    call = async (input) => {
        const city = input;
        const url =
            `https://api.openweathermap.org/data/2.5/forecast?q=camaçari&appid=${apiKey}&units=metric`;        

        try {
            const response = await fetch(url);
            const data = response.json();

            if (data.cod !== "200") {
                throw new Error("Erro na busca da previsão para cidade: " + city);
            }

            let totalRain = 0;

            for (let i = 0; i < 24; i++) {
                const forecast = data.list[i];
                if (forecast && forecast.rain && forecast.rain["3h"]) {
                    totalRain += forecast.rain["3h"];
                }
            }

            return "A quantidade total de chuva esperada para os próximos três dias em " + city + " é de " + totalRain.toFixed(2) + " mm.";
        } catch (error) {
            console.error(error);
        }
    }

}

