import { openai } from "@ai-sdk/openai"
import { hasToolCall, stepCountIs, tool, ToolLoopAgent } from "ai"
import { z } from "zod"
import "dotenv/config"

export const add = tool({
    title: "add numbers",
    description: "Add two numbers",
    inputSchema: z.object({
        num1: z.number(),
        num2: z.number(),
    }),
    execute: async ({ num1, num2 }) => {
        return num1 + num2;
    }
});

export const getWeather = tool({
    title: "Gets the weather",
    description: "Gets the weather and inferre longitude and latitude",
    // needsApproval: true, 
    inputSchema: z.object({
        city: z.string().describe('Name of the city'),
        latitude: z.number(),
        longitude: z.number(),
    }),
    execute: async ({ city, latitude, longitude }) => {
        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weathercode,relativehumidity_2m&timezone=auto`,
        );

        const weatherData = await response.json();
        return {
            temperature: weatherData.current.temperature_2m,
            weatherCode: weatherData.current.weathercode,
            humidity: weatherData.current.relativehumidity_2m,
            city,
        };
    }
})

const main = async () => {
    const agent = new ToolLoopAgent({
        model: openai('gpt-5-mini'),
        stopWhen: [hasToolCall('add'), stepCountIs(10)],
        tools: {
            add,
            getWeather
        }
    });

    const result = await agent.generate({
        prompt: "Get Weather in Zurich and Geneva then add them together. Use Celsius",
    });

    console.log({ steps: result.steps.length })
    console.log({ result: result.text })
}

main()