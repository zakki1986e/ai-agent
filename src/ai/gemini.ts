import { GoogleGenAI } from "@google/genai";
import { config } from "../app/config";
import { SYSTEM_PROMPT } from "./prompts";

const ai = new GoogleGenAI({
  apiKey: config.geminiApiKey,
});

export async function generateReply(
  userMessage: string,
  customSystemPrompt?: string
): Promise<string> {
  const systemPrompt = customSystemPrompt || SYSTEM_PROMPT;

  const response = await ai.models.generateContent({
    model: config.geminiModel,
    contents: [
      {
        role: "user",
        parts: [
          {
            text: `${systemPrompt}\n\nUser: ${userMessage}`,
          },
        ],
      },
    ],
  });

  return response.text?.trim() || "Maaf, aku belum bisa jawab sekarang.";
}