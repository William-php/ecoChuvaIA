import "dotenv/config";
import express from 'express';
import cors from 'cors';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { initializeAgentExecutorWithOptions } from 'langchain/agents';
//import { AgentExecutor } from "langchain/agents";
//import { createToolCallingAgent } from "langchain/agents";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { WaterCalculator } from './water_calculator.js';
import { WeatherTool } from './weather_tool.js';
import { MessagesPlaceholder } from "@langchain/core/prompts";
import { HumanMessage } from "@langchain/core/messages";

const apiKey = process.env.GOOGLE_API_KEY;
const app = express();
app.use(cors());
app.use(express.json());

const tools = [
    new WaterCalculator(),
    new WeatherTool()
];

app.post('/ask', async (req, res) => {
    try {
        
        const { question } = req.body;
        
        const model = new ChatGoogleGenerativeAI({
            model: "gemini-2.5-flash",
            temperature: 0.4,
            apiKey: apiKey
        });

        const prompt = ChatPromptTemplate.fromMessages([
            "system", "You are a helpful assistant",
            new MessagesPlaceholder("msgs")
        ]);
        const a = await prompt.invoke({msgs: [new HumanMessage("São Paulo futebol clube")]});
        console.log("meu prompt: ", a);

        const executor = await initializeAgentExecutorWithOptions(
            tools,
            model,
            { agentType: "zero-shot-react-description", verbose: true }
        );

        // const agentExecutor = await new AgentExecutor({
        //     tools,
        //     model
        // });

        const result = await executor.run(question);
        // const result2 = await agentExecutor.invoke({input: question});
        
        res.json({ answer: result });
    } catch (error) {
        res.status(500).json({ error: error.message });
        console.log(error);
    }
});

app.listen(3001, () => {
    console.log('Backend rodando na porta 3001');
});