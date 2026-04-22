

import { openai } from "@ai-sdk/openai"
import { google } from "@ai-sdk/google"
import { generateText } from "ai"
import "dotenv/config"

// This section explores text to text and prompt engineering.
// We will also look at the limitation of llms

const main = async () => {
    const result = await generateText({
        model: openai('gpt-5.4'),
        //model: google('gemini-2.5-flash'),
        prompt: "When is the next ZurichJS Conf?"
    })
    console.log({ result: result.text })
}

main()