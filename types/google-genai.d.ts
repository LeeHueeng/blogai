declare module "@google/genai" {
  export class GoogleGenAI {
    constructor(config: { apiKey: string });
    models: {
      generateContent(input: {
        model: string;
        contents:
          | string
          | Array<{
              role: string;
              parts: Array<{ text: string }>;
            }>;
      }): Promise<{ text?: string } | { response?: { text?: () => string } }>;
    };
  }
}
