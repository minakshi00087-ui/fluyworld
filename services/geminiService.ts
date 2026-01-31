import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ArtStyle, GenerationOptions, MangaScript, Genre, StoryTone } from "../types";

// Initialize Gemini Client
// CRITICAL: Using process.env.API_KEY as per instructions
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const mangaScriptSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "The title of the manga." },
    summary: { type: Type.STRING, description: "A brief summary of the story arc." },
    pages: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          pageNumber: { type: Type.INTEGER },
          panels: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                description: { type: Type.STRING, description: "Detailed visual description for the panel art. Include character appearance, action, angle, and background." },
                dialogue: { type: Type.STRING, description: "The dialogue or monologue text. Use 'Speaker: Text' format. If silence, describe the sound effect or silence." },
                layoutHint: { type: Type.STRING, enum: ["wide", "tall", "square"], description: "Suggested aspect ratio for the panel." }
              },
              required: ["description", "dialogue", "layoutHint"]
            }
          }
        },
        required: ["pageNumber", "panels"]
      }
    }
  },
  required: ["title", "summary", "pages"]
};

export const generateMangaScript = async (
  rawText: string,
  options: GenerationOptions
): Promise<MangaScript> => {
  const modelId = "gemini-3-flash-preview"; 

  const prompt = `
    Act as a professional Manga Editor. Convert the following story script into a structured Manga layout.
    
    Story Script:
    "${rawText}"

    Configuration:
    - Genre: ${options.genre}
    - Tone: ${options.tone}
    - Target Audience: Seinen/Shonen mix

    Instructions:
    1. Break the story down into pages and panels.
    2. Rewrite dialogue to sound like natural anime subtitles (using Japanese nuances like honorifics if appropriate).
    3. Ensure the 'description' for each panel is highly descriptive for an AI Image Generator (describe lighting, camera angle, character expression, background).
    4. Keep the pacing ${options.tone}.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: mangaScriptSchema,
        systemInstruction: "You are an expert Japanese Manga Creator. You specialize in visual storytelling and panel layout.",
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const parsed = JSON.parse(text) as MangaScript;
    
    // Post-process to add IDs
    parsed.pages.forEach(page => {
      page.panels.forEach((panel, idx) => {
        // @ts-ignore - dynamic property assignment for frontend state key
        panel.id = `page-${page.pageNumber}-panel-${idx}-${Date.now()}`;
      });
    });

    return parsed;
  } catch (error) {
    console.error("Error generating manga script:", error);
    throw error;
  }
};

export const generatePanelImage = async (
  panelDescription: string,
  style: ArtStyle
): Promise<string> => {
  const modelId = "gemini-2.5-flash-image"; 

  const prompt = `
    Draw a manga/anime panel based on this description: "${panelDescription}".
    
    Art Style: ${style}. 
    High quality, detailed, masterpiece. 
    If "Classic Black & White Manga", ensure high contrast ink lines and screentones.
    If "Modern Anime Color", use vibrant cel-shading.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        // Nano banana models do not support responseMimeType
      }
    });

    // Extract image
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image generated");
  } catch (error) {
    console.error("Error generating panel image:", error);
    throw error;
  }
};
