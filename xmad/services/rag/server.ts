import { GoogleGenerativeAI } from "@genkit-ai/googleai";
import { genkit } from "genkit";
import fs from "fs";

// Initialize Genkit with Google AI using environment variable
const ai = genkit({
  plugins: [GoogleGenerativeAI({ apiKey: process.env.GEMINI_API_KEY })],
});

const store = process.env.RAG_PATH || "/opt/xmad/services/rag-store/";
if (\!fs.existsSync(store)) {
  fs.mkdirSync(store, { recursive: true });
}

export async function answer(q: string) {
  try {
    const content = fs.readdirSync(store)
      .map(f => fs.readFileSync(store + f, "utf-8"))
      .join("\n");
    const prompt = `Context:\n${content}\n\nQuestion: ${q}`;
    const { text } = await ai.generate(prompt);
    return text || "No answer available.";
  } catch (error) {
    console.error("Error generating answer:", error);
    return "Sorry, I encountered an error while processing your question.";
  }
}
