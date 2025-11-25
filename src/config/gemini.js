import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

async function runChat(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ text: prompt }],
    });

    console.log("RAW RESPONSE:", response);

    const text =
      response.candidates?.[0]?.content?.parts?.[0]?.text ??
      "No text found in response";

    console.log("FINAL TEXT:", text);

    return text;

  } catch (error) {
    console.error("Gemini Error:", error);
    return "Gemini error: " + error.message;
  }
}

export default runChat;
