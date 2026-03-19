import Groq from "groq-sdk";
import dotenv from 'dotenv';

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const generateQuestion = async (domain: string, difficulty: string) => {
  const prompt = `
Generate a programming MCQ.

Domain: ${domain}
Difficulty: ${difficulty}

Rules:
- 4 options
- strictly one correct answer
- short programming concept
- Return strictly in JSON format matching this exact schema:
{
  "question": "What is the capital of France?",
  "options": ["Paris", "London", "Berlin", "Madrid"],
  "answer": "Paris"
}

Do not return any markdown wrappers like \`\`\`json, just the pure JSON string.
`;

  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      model: "llama-3.1-8b-instant",
      temperature: 0.7,
      max_tokens: 500,
    });

    const content = chatCompletion.choices[0]?.message?.content || "{}";
    
    // Attempt to parse out any markdown blocks if the LLM disobeys
    const jsonStr = content.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(jsonStr);
  } catch (err) {
    console.error("Groq AI Error:", err);
    throw new Error("Failed to generate question");
  }
};
