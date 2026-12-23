"use server";

import { openai } from "@ai-sdk/openai";
import { generateImage } from "ai";

export const generateAssistantImage = async (prompt: string): Promise<GenerateImage> => {
  const result = await generateImage({
    model: openai.image("gpt-image-2.6-flare"),
    prompt,
    size: "1024x1024",
    providerOptions: { openai: { outputFormat: "png" } },
  });
  return { url: `data:image/png;base64,${result.images[0].base64}`, prompt };
};
