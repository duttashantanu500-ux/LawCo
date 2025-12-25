
import { GoogleGenAI, Type } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async analyzeLegalQuery(query: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Analyze the following legal query and extract the most relevant practice area and country if mentioned. 
        Query: "${query}"`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              suggestedPracticeArea: {
                type: Type.STRING,
                description: "The legal practice area that fits the query best (e.g., Corporate Law, Family Law, etc.)"
              },
              detectedCountry: {
                type: Type.STRING,
                description: "The country mentioned or implied in the query, or 'Global' if not specified."
              },
              summary: {
                type: Type.STRING,
                description: "A short 1-sentence summary of what the user needs."
              }
            },
            required: ["suggestedPracticeArea", "detectedCountry", "summary"]
          }
        }
      });

      if (!response.text) return null;
      return JSON.parse(response.text);
    } catch (error) {
      console.error("Gemini analysis failed:", error);
      return null;
    }
  }

  async generateBioDraft(profile: any) {
    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Write a professional, compelling bio for a lawyer with the following details:
        Name: ${profile.name}
        Country: ${profile.country}
        Practice Areas: ${profile.practiceAreas.join(", ")}
        Experience: ${profile.experience} years
        Languages: ${profile.languages.join(", ")}`,
        config: {
          systemInstruction: "You are an expert legal marketing copywriter. Write a bio that is trustworthy, professional, and concise (under 100 words)."
        }
      });

      return response.text;
    } catch (error) {
      console.error("Bio generation failed:", error);
      return "";
    }
  }
}

export const geminiService = new GeminiService();
