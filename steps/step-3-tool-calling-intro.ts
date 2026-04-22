import { openai } from "@ai-sdk/openai"
import { generateText, tool } from "ai"
import { z } from "zod"
import "dotenv/config"

// Experiments you can run/try:
// 1 - enable strict mode
// 2 - change the model and see the behaviour
// 3 - Improve the prompt to see accurate tool calling
// 4 - Human in the loop: add needs for approval before calling a tool

const main = async () => {
    const result = await generateText({
        model: openai('gpt-5-mini'),
        prompt: "What is 5 + 10?",
        tools: {
            addNumbers: tool({
                description: "Add two numbers",
                inputSchema: z.object({
                    num1: z.number(),
                    num2: z.number(),
                }),
                execute: async ({ num1, num2}) => {
                    return num1 + num2; 
                }
            })
        }
    })
    console.log({toolCalls: result.toolCalls})
    console.log({toolResults: result.toolResults})
    console.log({result: result.text})
}

main()