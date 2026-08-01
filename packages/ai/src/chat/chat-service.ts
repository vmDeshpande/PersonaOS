import { getGroqClient } from "../providers/groq/groq-provider";

export class ChatService {
  private readonly client = getGroqClient();

  async complete(systemPrompt: string, userPrompt: string): Promise<string> {
    const completion = await this.client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.2,

      response_format: {
        type: "json_object",
      },

      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: userPrompt,
        },
      ],
    });

    const message = completion.choices.at(0);

    if (!message?.message?.content) {
      throw new Error("Empty AI response.");
    }

    return message.message.content;
  }
}
