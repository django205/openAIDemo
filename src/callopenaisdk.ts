// src/index.ts
import OpenAI from "openai";
import * as dotenv from "dotenv";

dotenv.config();

// Initialize client with Perplexity endpoint
const client = new OpenAI({
  apiKey: process.env.PERPLEXITY_API_KEY,
  baseURL: process.env.PERPLEXITY_BASE_URL, // Perplexity base URL
});

async function simpleQuery(question: string) {
  const response = await client.chat.completions.create({
    model: "sonar", // Perplexity Pro model
    messages: [
      { role: "system", content: "You are a helpful AI that cites sources." },
      { role: "user", content: question },
    ],
    temperature: 0.2,
    max_tokens: 100,
  });

  console.log(response.choices[0].message?.content);
}

// Run test
simpleQuery("Explain Retrieval-Augmented Generation (RAG) with examples.");
