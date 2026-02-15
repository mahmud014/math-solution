
import { GoogleGenAI, Type } from "@google/genai";

export interface MathAnalysisResult {
  analysis: string;
  recommendations: string[];
  riskLevel: 'Low' | 'Medium' | 'High';
}

export const solveMathProblem = async (textPrompt: string, base64Image?: string, language: 'bn' | 'en' = 'bn'): Promise<MathAnalysisResult> => {
  // Always initialize GoogleGenAI with the API_KEY from environment variables
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const langInstruction = language === 'bn' 
    ? "Provide all explanations and analysis in Bangla. Keep mathematical formulas and symbols in standard English format." 
    : "Provide all explanations and analysis in clear English.";

  const parts: any[] = [{ text: `You are 'Math Solution BD AI'. 
    Solve the problem step-by-step. 
    1. Identify the math problem. 
    2. Provide logical breakdown. 
    3. ${langInstruction}
    
    Context: ${textPrompt}` }];

  if (base64Image) {
    parts.push({
      inlineData: {
        mimeType: "image/jpeg",
        data: base64Image.split(',')[1]
      }
    });
  }

  // Use gemini-3-pro-preview for complex reasoning tasks like solving math problems
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: [{ parts }],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          analysis: { type: Type.STRING },
          recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
          riskLevel: { type: Type.STRING }
        },
        required: ["analysis", "recommendations", "riskLevel"]
      },
    },
  });

  // Access the generated text using the .text property (not a method)
  return JSON.parse(response.text || "{}");
};
