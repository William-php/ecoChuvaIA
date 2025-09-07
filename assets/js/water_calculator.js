import { Tool } from "langchain/tools";

export class WaterCalculator extends Tool {
    name = "water_calculator";
    description =  "Útil para obter a quantidade de chuva (em mm) para uma determinada cidade nos próximos 3 dias.";

    call = async (input) => {
        console.log("Water calculator | input:  ", input);
        try {
            const {area, rainNm} = JSON.parse(input);
            

            if (typeof area !== "number" || typeof rainNm !== "number" 
                || isNaN(area) || isNaN(rainNm)) {
                    throw new Error("Erro: Os parâmetros de entrada devem ser números. Por favor, forneça a área e a chuva em formato numérico.");
            }
            const runOffCoeficient = 0.85;

            const storedWater = area * rainNm * runOffCoeficient;

            return  `Com ${area}m² de área de captação e ${rainNm}mm de chuva, é possível armazenar aproximadamente ${storedWater.toFixed(2)} litros de água. Além disso, é possível economizar aproximadamente: R$${storedWater.toFixed(2) * 2}`
        } catch (error) {   
            console.error(error);
        }
    }
}