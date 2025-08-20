
import { GoogleGenAI } from "@google/genai";
import type { GroundingChunk } from '@google/genai';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export interface ResearchResult {
  analysis: string;
  sources: GroundingChunk[];
}

export const getResearchAnalysis = async (topic: string, query: string): Promise<ResearchResult> => {
  try {
    const prompt = `
      Subject: ${topic}
      Research Query: ${query}

      Based on the subject and query, provide a detailed analysis and summary. 
      Use your knowledge and search capabilities to find relevant, up-to-date information.
      Present the information in a clear, well-structured format suitable for a student's research.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const analysis = response.text;
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    return { analysis, sources };
  } catch (error) {
    console.error("Error fetching research analysis from Gemini API:", error);
    throw new Error("Failed to get a response from the AI. Please check your connection or API key.");
  }
};
