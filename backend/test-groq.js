const Groq = require("groq-sdk");
require('dotenv').config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function testGroq() {
  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [{ role: "user", content: "Say hello" }],
      model: "llama-3.1-8b-instant",
    });
    console.log("Groq API works:", chatCompletion.choices[0].message.content);
    process.exit(0);
  } catch (err) {
    console.error("Groq API failed:", err.message);
    process.exit(1);
  }
}

testGroq();
