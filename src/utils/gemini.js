import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export async function invokeGemini({ prompt, jsonSchema = null }) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    let fullPrompt = prompt;

    if (jsonSchema) {
      fullPrompt += `\n\nIMPORTANT: Respond ONLY with valid JSON matching this schema. No markdown, no code blocks, just pure JSON:\n${JSON.stringify(jsonSchema, null, 2)}`;
    }

    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    let text = response.text();

    if (jsonSchema) {
      // Clean up the response - remove markdown code blocks if present
      text = text
        .replace(/```json\n?/g, "")
        .replace(/```\n?/g, "")
        .trim();
      try {
        return JSON.parse(text);
      } catch (e) {
        console.error("Failed to parse JSON:", e);
        console.log("Raw response:", text);
        throw new Error("Failed to parse AI response as JSON");
      }
    }

    return text;
  } catch (error) {
    console.error("Gemini API error:", error);
    throw error;
  }
}
