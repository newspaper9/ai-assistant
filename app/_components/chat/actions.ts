"use server";

import { openai } from "@ai-sdk/openai";
import { auth } from "@clerk/nextjs/server";
import { generateImage, convertToModelMessages, streamText, toUIMessageStream, type UIMessage } from "ai";
import { promptSchema } from "@/schemas/model";

const requireUser = async () => {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");
};

export const streamChat = async ({ messages }: { messages: UIMessage[] }) => {
  await requireUser();
  const result = streamText({
    model: openai.chat("gpt-6-luna"),
    messages: await convertToModelMessages(messages),
  });
  return toUIMessageStream({ stream: result.stream });
};

export const generateAssistantImage = async (prompt: string) => {
  await requireUser();
  const validPrompt = promptSchema.parse(prompt);
  const result = await generateImage({
    model: openai.image("gpt-image-2.6-flare"),
    prompt: validPrompt,
    size: "1024x1024",
    maxRetries: 0,
    providerOptions: { openai: { outputFormat: "png" } },
  });
  return { url: `data:image/png;base64,${result.images[0].base64}`, prompt: validPrompt };
};
