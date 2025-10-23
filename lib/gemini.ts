import { GoogleGenAI } from "@google/genai";

export async function callGemini(
  system: string,
  user: string
): Promise<string> {
  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) throw new Error("GOOGLE_API_KEY is not set");

  const ai = new GoogleGenAI({ apiKey });
  const prompt = `${system}\n\n${user}`.trim();
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        role: "user",
        parts: [{ text: prompt }],
      },
    ],
  });
  const textFromDirect = (response as { text?: string }).text;
  const textFromNested = (
    response as { response?: { text?: () => string } }
  ).response?.text?.();
  const text = textFromDirect ?? textFromNested ?? "";
  return text;
}
