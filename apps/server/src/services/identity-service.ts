// @ts-ignore: Local workspace module source is outside tsconfig rootDir
import { OpenAIProvider } from "@personaos/ai";
import { IdentitySchema } from "../types/identity-schema";

export class IdentityService {
  private openai = new OpenAIProvider().getClient();

  async analyze(prompt: string) {
    const completion = await this.openai.chat.completions.create({
      model: "gpt-4.1",

      response_format: {
        type: "json_object",
      },

      messages: [
        {
          role: "system",
          content: `
You are PersonaOS.

Analyze the user's future aspirations.

Extract

futureRole

currentSkills

interests

learningStyle

availableHoursPerDay

targetTimeline

currentLevel

summary

Return ONLY valid JSON.
`,
        },

        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const content = completion.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error("OpenAI returned an empty response.");
    }

    const json = JSON.parse(content);

    return IdentitySchema.parse(json);
  }
}
