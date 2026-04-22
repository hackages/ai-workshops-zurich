import { openai } from "@ai-sdk/openai"
import { generateText, Output, stepCountIs, tool } from "ai"
import { z } from "zod"
import "dotenv/config"

// The goal of this step is learn about building multi tools agent, 
// Mastering toolsteps and improving your prompt engineering skills
// Bonus: stepCountIs and structured output 

const main = async () => {
    const result = await generateText({
        model: openai('gpt-5-mini'),
        prompt: "Get Weather in Zurich and Geneva then add them together. Use Celsius",
        stopWhen: stepCountIs(3),
        output: Output.object({
            schema: z.object({
                sum: z.number(),
                temperature1: z.object({
                    city: z.string(),
                    temperature: z.string(),
                }),
                temperature2: z.object({
                    city: z.string(),
                    temperature: z.string(),
                }),
            })
        }),
        tools: {
            add: tool({
                description: "Add two numbers",
                inputSchema: z.object({
                    num1: z.number(),
                    num2: z.number(),
                }),
                execute: async ({ num1, num2 }) => {
                    return num1 + num2;
                }
            }),
            getWeather: tool({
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
        }
    })

    console.log({ result: result.output })
    console.log({ steps: result.steps.length })
    // console.log(JSON.stringify(result.steps, null, 2))
}

main()