import { GoogleGenAI, Type } from "@google/genai";

// Ensure API key is available
const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

export interface MarketingIdea {
  title: string;
  description: string;
  difficulty: string;
  impact: string;
}

export const generateMarketingIdeas = async (
  businessType: string,
  location: string
): Promise<MarketingIdea[]> => {
  if (!apiKey) {
    console.warn("API Key is missing. Returning mock data for demo purposes.");
    return [
      {
        title: "Local Influencer Partnership",
        description: `Identify 3 micro-influencers in ${location} and offer a free trial in exchange for a story highlight.`,
        difficulty: "Medium",
        impact: "High"
      },
      {
        title: "Google Maps Optimization",
        description: "Update your GMB profile with 5 new photos and respond to the last 3 reviews to boost local SEO visibility.",
        difficulty: "Easy",
        impact: "High"
      },
      {
        title: "Community Flash Sale",
        description: "Run a 24-hour 'locals only' flash sale advertised via Facebook Groups specific to the area.",
        difficulty: "Easy",
        impact: "Medium"
      }
    ];
  }

  try {
    const prompt = `
      You are a world-class marketing strategist for local businesses.
      Generate 3 specific, creative, and high-impact marketing campaign ideas for a "${businessType}" located in "${location}".
      Focus on strategies that drive new client acquisition.
      Return the response as a JSON array.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              difficulty: { type: Type.STRING, enum: ["Easy", "Medium", "Hard"] },
              impact: { type: Type.STRING, enum: ["Low", "Medium", "High"] }
            },
            required: ["title", "description", "difficulty", "impact"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as MarketingIdea[];

  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback in case of API error to ensure UI doesn't break
    return [
        {
          title: "Referral Program Reboot",
          description: "Incentivize your current happy clients to bring in friends with a double-sided reward system.",
          difficulty: "Easy",
          impact: "High"
        },
        {
          title: "Localized SEO Content",
          description: `Create a blog post or landing page specifically targeting keywords related to ${businessType} in ${location}.`,
          difficulty: "Medium",
          impact: "Medium"
        },
        {
          title: "Social Media Contest",
          description: "Run a 'Tag a Friend' contest on Instagram to increase brand awareness in the local community.",
          difficulty: "Easy",
          impact: "Medium"
        }
      ];
  }
};