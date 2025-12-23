import { GoogleGenAI, Type, Schema } from "@google/genai";
import { StylistResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    analysis: {
      type: Type.OBJECT,
      properties: {
        bodyType: { type: Type.STRING, description: "Inferred body shape (e.g., Hourglass, Pear, Athletic)" },
        seasonalColorPalette: { type: Type.STRING, description: "Suggested seasonal color analysis (e.g., Deep Autumn, Light Spring)" },
        skinToneDescription: { type: Type.STRING, description: "Brief objective description of skin tone for color matching" },
        styleKeywords: { 
          type: Type.ARRAY, 
          items: { type: Type.STRING },
          description: "3-5 keywords describing the user's vibe based on the image"
        }
      },
      required: ["bodyType", "seasonalColorPalette", "skinToneDescription", "styleKeywords"]
    },
    outfits: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "A creative, fashion-editorial title for this outfit" },
          top: { type: Type.STRING, description: "Detailed description of the top piece" },
          bottom: { type: Type.STRING, description: "Detailed description of the bottom piece" },
          outerwear: { type: Type.STRING, description: "Coat, jacket, or layer. Empty if not needed." },
          shoes: { type: Type.STRING, description: "Footwear details" },
          accessories: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of accessories"
          },
          colors: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Primary color palette"
          },
          patterns: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Patterns or textures used"
          },
          occasion: { type: Type.STRING, description: "Best suited occasion" },
          stylingTips: { type: Type.STRING, description: "Specific advice on how to wear this look based on the user's body type" }
        },
        required: ["name", "top", "bottom", "shoes", "accessories", "colors", "patterns", "occasion", "stylingTips"]
      }
    }
  },
  required: ["analysis", "outfits"]
};

export const generateOutfitRecommendations = async (
  imageBase64: string,
  style: string,
  occasion: string,
  budget: string,
  gender: string,
  season: string
): Promise<StylistResponse> => {
  const modelId = "gemini-2.5-flash"; 

  const prompt = `
    You are an elite Personal Stylist and Fashion Director.
    
    1. **Analyze the Photo**: Identify the user's body type, silhouette, and skin undertones. Determine their "Seasonal Color Analysis" (e.g., Winter, Summer).
    2. **Curate Looks**: Generate 3 distinct high-fashion yet wearable outfit recommendations based on the inputs.
    
    User Profile:
    - Gender Preference: ${gender}
    - Personal Style: ${style}
    - Target Occasion: ${occasion}
    - Current Season: ${season}
    - Budget: ${budget}

    Guidelines:
    - Use evocative, editorial fashion language.
    - Ensure colors flatter the user's analyzed skin tone.
    - Balance trends with timeless style.
    - Specifically tailor the fit descriptions to the analyzed body type.
    
    Output JSON ONLY based on the schema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [
          { inlineData: { mimeType: "image/jpeg", data: imageBase64 } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.65,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");

    return JSON.parse(text) as StylistResponse;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate styles. Please try again.");
  }
};
