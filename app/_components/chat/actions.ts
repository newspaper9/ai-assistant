"use server";

import { openai } from "@ai-sdk/openai";
import { generateImage, convertToModelMessages, type UIMessage, streamText, toUIMessageStream} from "ai";
import { promptSchema} from "@/schemas/model"


export const streamChat= async({messages}: {messages: UIMessage[]})=>{
  const convertedMessages= await convertToModelMessages(messages);

  const result = streamText({
    model: openai.chat("gpt-6-luna"),
    messages:convertedMessages,
  });
  return toUIMessageStream({ stream: result.stream});
}
export const generateAssistantImage = async (prompt: string) => {
  const validPrompt=promptSchema.parse(prompt);
  const result = await generateImage({
    model: openai.image("gpt-image-2.6-flare"),
    prompt,
    size: "1024x1024",
    maxRetries:0,
    providerOptions: { openai: { outputFormat: "png" } },
  });
  return { url: `data:image/png;base64,${result.images[0].base64}`, prompt };
};
