
import { GoogleGenAI, Type } from "@google/genai";
import type { GameConcept } from '../types';

const GAME_CONCEPT_SCHEMA = {
    type: Type.OBJECT,
    properties: {
        title: {
            type: Type.STRING,
            description: "A catchy, cool title for the game."
        },
        tagline: {
            type: Type.STRING,
            description: "A short, punchy tagline or summary for the game."
        },
        worldDesign: {
            type: Type.STRING,
            description: "A paragraph describing the open-world city, its districts, dynamic elements like weather and time of day, and interactive features."
        },
        playerMechanics: {
            type: Type.STRING,
            description: "A paragraph detailing the player character's abilities: movement (walking, swimming, etc.), vehicle interaction, and core stats like health."
        },
        combatSystem: {
            type: Type.STRING,
            description: "A paragraph explaining the combat system, including types of weapons (melee and ranged), shooting mechanics, and defensive options like a cover system."
        },
        aiNpcs: {
            type: Type.STRING,
            description: "A paragraph describing the behavior of AI characters, including civilian reactions, police response based on a wanted level, and hostile gang NPCs."
        },
        missionIdeas: {
            type: Type.ARRAY,
            items: {
                type: Type.STRING
            },
            description: "A list of 3-5 interesting and creative mission ideas that fit the game's theme, ranging from main storyline quests to side activities."
        },
        uiHud: {
            type: Type.STRING,
            description: "A paragraph outlining the key elements of the User Interface and Heads-Up Display, such as the mini-map, health bars, weapon selector, and wanted level indicator."
        }
    },
    required: ["title", "tagline", "worldDesign", "playerMechanics", "combatSystem", "aiNpcs", "missionIdeas", "uiHud"]
};

const PROMPT = `
You are a creative director and lead designer for a new AAA open-world action game heavily inspired by the Grand Theft Auto series. 
Your task is to generate a fresh, compelling, and detailed game concept. 
Flesh out all the major elements to create an immersive, detailed, and dynamic game world.
Provide a unique title, a cool setting, and creative ideas for each category.
`;

export async function generateGameConcept(): Promise<GameConcept> {
  // We will use a mock API key for this example.
  // In a real application, this should be a secret environment variable.
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
      throw new Error("API_KEY environment variable not set.");
  }
  
  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: PROMPT,
      config: {
        responseMimeType: "application/json",
        responseSchema: GAME_CONCEPT_SCHEMA,
        temperature: 0.9,
        topP: 1,
      },
    });

    const jsonText = response.text.trim();
    const parsedData = JSON.parse(jsonText);

    // Basic validation to ensure the parsed data matches the GameConcept structure
    if (
        typeof parsedData.title === 'string' &&
        typeof parsedData.tagline === 'string' &&
        typeof parsedData.worldDesign === 'string' &&
        Array.isArray(parsedData.missionIdeas)
    ) {
        return parsedData as GameConcept;
    } else {
        throw new Error("Received malformed data from API.");
    }
  } catch (error) {
    console.error("Error generating game concept:", error);
    throw new Error("Failed to generate game concept from AI. Please check the API configuration and try again.");
  }
}
