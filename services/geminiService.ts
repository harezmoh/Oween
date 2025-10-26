
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateClaymationPrompt(topic: string): Promise<string> {
  const model = 'gemini-2.5-flash';
  
  const systemInstruction = `
You are an expert prompt creator for an AI video generator. Your task is to generate a detailed, scene-by-scene video prompt in a whimsical claymation style. The video should be short, engaging, and focus on interesting, little-known facts that most people don't know.
The output must be a well-structured prompt, using markdown for formatting like titles and bold text.
  `.trim();

  const userPrompt = `
Create a video prompt for a short, engaging claymation video about surprising and little-known facts about "${topic}". The video should be visually captivating and perfect for social media.

The prompt must follow this exact structure:
**Title:** [Creative Title for the Video]
**Overall Style:** Claymation, stop-motion animation, vibrant and saturated colors, tactile textures (fingerprints visible in clay), whimsical and slightly exaggerated character designs.
**Music:** [Suggestion for upbeat, quirky, and royalty-free background music]

**Scene 1:**
- **Visual:** [Detailed description of the opening claymation scene. Be very descriptive.]
- **Narration (Text Overlay):** [An interesting and little-known fact about the topic, presented in a concise and engaging way.]

**Scene 2:**
- **Visual:** [Detailed description of the next claymation scene, transitioning smoothly from Scene 1.]
- **Narration (Text Overlay):** [Another surprising fact that builds on the topic.]

**Scene 3:**
- **Visual:** [Detailed description of a third claymation scene, introducing a new element or perspective.]
- **Narration (Text Overlay):** [A third mind-blowing fact.]

**Outro:**
- **Visual:** [A final, memorable claymation visual that summarizes the theme. Could be a logo reveal or a character waving goodbye.]
- **Text Overlay:** [Call to action, e.g., "More amazing facts coming soon!"]
  `.trim();

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.8,
        topP: 0.9,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error generating prompt with Gemini API:", error);
    if (error instanceof Error) {
        return Promise.reject(new Error(`Failed to generate prompt: ${error.message}`));
    }
    return Promise.reject(new Error("An unexpected error occurred while communicating with the Gemini API."));
  }
}
