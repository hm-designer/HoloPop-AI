import { GoogleGenAI, Type } from "@google/genai";
import { BrandInput, GeneratedProposal, Holiday } from "../types";

const apiKey = process.env.API_KEY;

// Initialize the client via the documented method
const ai = new GoogleGenAI({ apiKey: apiKey });

export const generatePopUpProposal = async (
  brand: BrandInput,
  holiday: Holiday,
  imageBase64?: string
): Promise<GeneratedProposal> => {
  if (!apiKey) {
    throw new Error("API Key is missing in environment variables.");
  }

  // Step 1: Analyze Brand and Generate Text Concepts
  const textPrompt = `
    Act as a world-class Retail Interior Designer and Brand Strategist for Collective Brand Spaces (shared retail environments).
    
    1. Analyze the following collective/brand profile based on their input.
    2. Create TWO (2) distinct conceptual holiday interior pop-up store design proposals for the holiday: ${holiday}.
       - Concept 1: A "Classic/Signature" interpretation that stays very safe and close to the collective's core roots.
       - Concept 2: An "Avant-Garde/Bold" interpretation that takes a creative risk or uses unexpected materials/layouts.
    
    Collective/Brand Name: ${brand.name}
    Industry: ${brand.industry}
    Description: ${brand.description}
    Target Audience: ${brand.targetAudience}

    The design must accurately reflect the collective's shared identity while integrating the specific themes of ${holiday}.
    The layout zones should explain how to transform a standard 50sqm rectangular retail space into a unified multi-brand experience.
  `;

  let proposal: GeneratedProposal;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: textPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analysis: {
              type: Type.OBJECT,
              properties: {
                archetype: { type: Type.STRING, description: "e.g., The Explorer, The Sage, The Lover" },
                keyCharacteristics: { type: Type.ARRAY, items: { type: Type.STRING } },
                visualIdentityKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
                tone: { type: Type.STRING }
              },
              required: ["archetype", "keyCharacteristics", "visualIdentityKeywords", "tone"]
            },
            concepts: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  conceptName: { type: Type.STRING, description: "A creative title for the pop-up concept" },
                  narrative: { type: Type.STRING, description: "A 2-3 sentence story explaining the concept" },
                  style: { type: Type.STRING, description: "One word style descriptor, e.g. Minimalist, Opulent" },
                  colorPalette: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Specific colors or hex codes" },
                  materials: { type: Type.ARRAY, items: { type: Type.STRING } },
                  layoutZones: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        zoneName: { type: Type.STRING },
                        purpose: { type: Type.STRING },
                        designElement: { type: Type.STRING }
                      },
                      required: ["zoneName", "purpose", "designElement"]
                    }
                  },
                  decorSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ["conceptName", "narrative", "style", "colorPalette", "materials", "layoutZones", "decorSuggestions"]
              }
            }
          },
          required: ["analysis", "concepts"]
        }
      }
    });

    let text = response.text;
    if (!text) {
        throw new Error("No response generated");
    }
    
    // Clean markdown code blocks if present (e.g. ```json ... ```)
    text = text.trim();
    if (text.startsWith('```')) {
      text = text.replace(/^```(json)?\n?/, '').replace(/\n?```$/, '');
    }
    
    proposal = JSON.parse(text) as GeneratedProposal;

  } catch (error) {
    console.error("Gemini API Error (Text Analysis):", error);
    throw error;
  }

  // Step 2: Generate Visualizations (Images) for ALL concepts
  // We process these in parallel to save time.
  try {
    const imagePromises = proposal.concepts.map(async (concept, index) => {
      const visualPrompt = `
        Create a photorealistic, high-end architectural interior photograph of a collective brand pop-up store (shared retail space with multiple display zones).
        
        Brand Vibe: ${proposal.analysis.tone} (${proposal.analysis.archetype}).
        Holiday Theme: ${holiday}.
        Concept Style: ${concept.style}.
        Concept Name: ${concept.conceptName}.
        Concept Narrative: ${concept.narrative}.
        
        Key Design Elements:
        - Colors: ${concept.colorPalette.join(', ')}.
        - Materials: ${concept.materials.join(', ')}.
        - Decor: ${concept.decorSuggestions.join(', ')}.
        
        Context: The image should show a cohesive multi-brand environment with distinct product display zones, not just a single shop counter.
        Lighting: Professional architectural lighting, atmospheric, seasonal.
        Perspective: Eye-level wide shot of the interior.
        Resolution: 4k, highly detailed.
      `;

      const imageParts: any[] = [];

      if (imageBase64) {
        // Image Editing / Transformation Mode
        imageParts.push({
          inlineData: {
            data: imageBase64,
            mimeType: 'image/jpeg',
          },
        });
        imageParts.push({ 
          text: `Redesign this exact interior space to match the following new collective concept. Keep the room structure but change the furniture, colors, and decor to create a multi-brand shared retail environment: ${visualPrompt}` 
        });
      } else {
        // Text-to-Image Mode
        imageParts.push({ text: visualPrompt });
      }

      const imageResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: imageParts },
      });

      // Extract the generated image from the response
      for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          const base64Data = part.inlineData.data;
          concept.generatedImage = `data:image/png;base64,${base64Data}`;
          break;
        }
      }
    });

    await Promise.all(imagePromises);

  } catch (error) {
    console.error("Gemini API Error (Image Generation):", error);
    // We don't throw here; we return the proposal without the images if image generation fails.
  }

  return proposal;
};