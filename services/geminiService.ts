
import { GoogleGenAI, Type } from "@google/genai";
import { AIRecommendation, RegionData } from "../types";

export class GeminiService {
  private static instance: GeminiService;
  private ai: GoogleGenAI;

  private constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  public static getInstance(): GeminiService {
    if (!GeminiService.instance) {
      GeminiService.instance = new GeminiService();
    }
    return GeminiService.instance;
  }

  public async getResourceRecommendation(region: RegionData): Promise<AIRecommendation> {
    const prompt = `Analyze the disaster risk for region: ${region.name}.
    Disaster Type: ${region.disasterType}
    Risk Level: ${region.riskLevel}
    Population: ${region.population}
    Elderly (High Vulnerability): ${region.elderlyCount}
    Children: ${region.childrenCount}
    Current Shelter Capacity: ${region.shelterCapacity}

    Provide a JSON object with recommended resources and evacuation planning. Focus on vulnerable populations (elderly/children).`;

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              medicalKits: {
                type: Type.OBJECT,
                properties: {
                  general: { type: Type.NUMBER },
                  pediatric: { type: Type.NUMBER },
                  mobility: { type: Type.NUMBER }
                },
                required: ['general', 'pediatric', 'mobility']
              },
              reliefSupplies: {
                type: Type.OBJECT,
                properties: {
                  foodUnits: { type: Type.NUMBER },
                  waterLiters: { type: Type.NUMBER },
                  temporaryShelters: { type: Type.NUMBER }
                },
                required: ['foodUnits', 'waterLiters', 'temporaryShelters']
              },
              evacuationPlan: {
                type: Type.OBJECT,
                properties: {
                  priority: { type: Type.ARRAY, items: { type: Type.STRING } },
                  routingPath: { type: Type.STRING }
                },
                required: ['priority', 'routingPath']
              }
            },
            required: ['medicalKits', 'reliefSupplies', 'evacuationPlan']
          }
        }
      });

      return JSON.parse(response.text.trim()) as AIRecommendation;
    } catch (error) {
      console.error("Gemini API Error:", error);
      // Fallback recommendation
      return {
        medicalKits: { general: 500, pediatric: 200, mobility: 100 },
        reliefSupplies: { foodUnits: 2000, waterLiters: 5000, temporaryShelters: 50 },
        evacuationPlan: { priority: ["Elderly", "Infants"], routingPath: "Via Highway 1 (Primary) and Route B (Backup)" }
      };
    }
  }
}
