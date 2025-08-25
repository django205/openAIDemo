// src/rag.ts
import OpenAI from "openai";
import * as dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.PERPLEXITY_API_KEY,
  baseURL: process.env.PERPLEXITY_BASE_URL, // Perplexity base URL
});

// Example docs that would come from your vector DB (Pinecone, Weaviate, Mongo, etc.)
interface Doc {
  id: string;
  text: string;
}

async function ragQuery(userQuery: string, docs: Doc[]) {
  const docsContext = docs.map((d) => `Doc ${d.id}: ${d.text}`).join("\n\n");
  const prompt = `
Use the following documents and your web knowledge to answer:

${docsContext}

Question: ${userQuery}
Provide citations when possible.
`;

  const response = await client.chat.completions.create({
    model: "sonar",
    messages: [
      { role: "system", content: "You are a knowledgeable assistant that combines document and web info." },
      { role: "user", content: prompt },
    ],
    temperature: 0.2,
    max_tokens: 100,
  });

  return response.choices[0].message?.content;
}

// Example usage
(async () => {
  const docs: Doc[] = [
    { id: "1", text: "RAG combines a retriever (to fetch docs) and a generator (LLM) for better accuracy." },
    { id: "2", text: "Perplexity Pro provides real-time web search integrated with LLMs." },
  ];

  const result = await ragQuery("Why does RAG reduce hallucinations?", docs);
  console.log(result);
})();
