import Groq from "groq-sdk";

let client: Groq | null = null;

export function getGroqClient() {
  if (!client) {
    if (!process.env.GROQ_API_KEY) {
      throw new Error("GROQ_API_KEY environment variable is missing.");
    }

    client = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });
  }

  return client;
}