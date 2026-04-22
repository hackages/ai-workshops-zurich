import { openai } from "@ai-sdk/openai"
import { generateText } from "ai"
import "dotenv/config"

// This section explore how to interact with the real world.
// Uncomment the tools section below and run this code
// Check the limitation of llms when no tools is provided

const main = async () => {
    const result = await generateText({
        model: openai('gpt-5-mini'),
        prompt: "When is the next ZurichJS Conf?",
        /*tools: {
            web_search: openai.tools.webSearch({}),
        },*/
    })
    console.log({result: result.text})
    console.log({sources: result.sources})
}

main()