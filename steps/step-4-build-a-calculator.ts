import { openai } from "@ai-sdk/openai"
import { generateText, tool } from "ai"
import { z } from "zod"
import "dotenv/config"

// Build a simple calculator with 2 operations: add and substract
// PS: this exercise is optional and can be completed in the last 20 minutes

const main = async () => {
    const result = await generateText({
        model: openai('gpt-5-mini'),
        prompt: "------ define your prompt here --------",
        tools: {
            calculator: tool({
                description: "A mini calculator",
                inputSchema: z.object({
                    operation: z.enum([
                    ]),
                    num1: z.number(),
                    num2: z.number(),
                }),
                execute: async () => {
                }
            })
        }
    })
    console.log({toolCalls: result.toolCalls})
    console.log({toolResults: result.toolResults})
    console.log({result: result.text})
}

main()