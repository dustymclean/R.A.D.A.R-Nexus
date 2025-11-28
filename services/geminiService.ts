import { GoogleGenAI, Type } from "@google/genai";
import { RadarAnalysisResult } from "../types";

const apiKey = process.env.API_KEY || ''; 

// Initialize GenAI client
// We create a function to get the client to handle potential missing keys gracefully during dev
const getAiClient = () => {
  if (!apiKey) {
    console.warn("API Key not found in environment variables.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const runRadarAnalysis = async (topic: string): Promise<RadarAnalysisResult> => {
  const ai = getAiClient();
  
  if (!ai) {
    // Mock response if no API key is present, to prevent app crash and allow UI testing
    return new Promise(resolve => setTimeout(() => resolve({
      topic,
      retrieve: "Simulated retrieval of data sets regarding " + topic + " from secure repositories.",
      analyze: "Pattern recognition algorithms detected 3 critical anomalies and 85% compliance alignment.",
      document: "Findings logged to immutable audit trail #8842-Alpha. Metadata structured per ISO 27001.",
      advise: "Immediate recommendation: Update policy configuration to match new NIST guidelines identified in analysis.",
      report: "Executive summary generated. Compliance score: 92/100. Risk level: Low."
    }), 2000));
  }

  const prompt = `
    You are the R.A.D.A.R. Intelligence Engine.
    The R.A.D.A.R. methodology stands for: Retrieve, Analyze, Document, Advise, Report.
    
    Your task is to process the following topic: "${topic}".
    
    Perform a simulation of the R.A.D.A.R. process on this topic and return a JSON object.
    
    1. Retrieve: Describe what data sources and information types you would gather.
    2. Analyze: Describe the analytical models or insights you would extract.
    3. Document: Describe how you would log and structure this data for auditability.
    4. Advise: Provide actionable recommendations based on the analysis.
    5. Report: Summarize the findings for a stakeholder.
    
    Return ONLY valid JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            retrieve: { type: Type.STRING },
            analyze: { type: Type.STRING },
            document: { type: Type.STRING },
            advise: { type: Type.STRING },
            report: { type: Type.STRING },
          },
          required: ["retrieve", "analyze", "document", "advise", "report"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    const result = JSON.parse(text);
    return {
      topic,
      ...result
    };

  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    throw error;
  }
};
