import { GoogleGenerativeAI } from '@google/generative-ai';

// In a real app, use react-native-config or similar
const API_KEY = 'YOUR_GEMINI_API_KEY'; 

const genAI = new GoogleGenerativeAI(API_KEY);

export const parseMedicineText = async (text: string) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `
      Extract medicine details from the following text and return a JSON object.
      Text: "${text}"
      
      Required JSON Structure:
      {
        "name": "string",
        "dosage": "string (e.g. 500mg)",
        "quantity": "number (estimate if not found, default 10)",
        "durationDays": "number (default 7)",
        "frequency": "daily" | "weekly" | "as_needed",
        "relationToFood": "before" | "after" | "with" | "none",
        "timesOfDay": ["morning", "afternoon", "evening", "night"] (select applicable)
      }
      
      Return ONLY the JSON string, no markdown formatting.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const textResponse = response.text();
    
    // Clean up markdown if present
    const cleanJson = textResponse.replace(/```json/g, '').replace(/```/g, '').trim();
    
    return JSON.parse(cleanJson);
  } catch (error) {
    console.error('Gemini Parse Error:', error);
    throw error;
  }
};
