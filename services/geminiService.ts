
import { GoogleGenAI, Modality, Type } from "@google/genai";
import type { EditedImage } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const editImage = async (
  base64ImageData: string,
  mimeType: string,
  prompt: string
): Promise<EditedImage> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64ImageData,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    if (!response.candidates || response.candidates.length === 0) {
      throw new Error("No candidates returned from the API.");
    }

    const parts = response.candidates[0].content.parts;
    let imageUrl: string | null = null;
    let text: string | null = null;

    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        const imageData = part.inlineData.data;
        const imageMimeType = part.inlineData.mimeType;
        imageUrl = `data:${imageMimeType};base64,${imageData}`;
      } else if (part.text) {
        text = part.text;
      }
    }

    if (!imageUrl) {
      throw new Error("API did not return an image. It may have refused the request.");
    }

    return { imageUrl, text };
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Gemini API Error: ${error.message}`);
    }
    throw new Error("An unknown error occurred while communicating with the Gemini API.");
  }
};

export const generateEditingSuggestions = async (
  base64ImageData: string,
  mimeType: string
): Promise<string[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64ImageData,
              mimeType: mimeType,
            },
          },
          {
            text: 'Analyze this image and provide 3 creative, distinct, and concise suggestions for how to edit it. The suggestions should be actionable editing prompts.',
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING,
                description: "An editing suggestion."
              }
            }
          },
          required: ["suggestions"],
        },
      },
    });

    const jsonString = response.text.trim();
    const result = JSON.parse(jsonString);

    if (result && Array.isArray(result.suggestions)) {
      return result.suggestions.slice(0, 3);
    }
    
    console.warn("API did not return valid suggestions in the expected format.");
    return [];

  } catch (error) {
    console.error("Error calling Gemini API for suggestions:", error);
    if (error instanceof Error) {
        throw new Error(`Gemini API Error: ${error.message}`);
    }
    throw new Error("An unknown error occurred while generating suggestions.");
  }
};
