import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Challenge, ChallengeType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const challengeSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    challenges: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          type: { type: Type.STRING, enum: [
            'TRANSLATE_TO_TARGET', 
            'TRANSLATE_TO_SOURCE', 
            'SELECT_MATCH', 
            'FILL_BLANK'
          ] },
          question: { type: Type.STRING },
          options: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                text: { type: Type.STRING },
                id: { type: Type.STRING }
              },
              required: ['text', 'id']
            }
          },
          correctOptionId: { type: Type.STRING },
          correctOrder: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING } 
          }
        },
        required: ['type', 'question', 'options', 'correctOptionId']
      }
    }
  }
};

export const generateLessonChallenges = async (topic: string, language: string): Promise<Challenge[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate 5 beginner-level language learning challenges for learning ${language}. 
      The topic is "${topic}".
      Provide a mix of translation, multiple choice, and fill-in-the-blank questions.
      Ensure the output is valid JSON matching the schema.
      For 'TRANSLATE_TO_SOURCE' or 'TRANSLATE_TO_TARGET', providing a list of word blocks in 'options' allows the user to build the sentence. 'correctOrder' should be the IDs of the options in the correct order.
      For 'SELECT_MATCH', it's a simple multiple choice.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: challengeSchema,
        temperature: 0.7
      }
    });

    const json = JSON.parse(response.text || "{}");
    
    // Map raw JSON to our TypeScript interface, adding IDs if missing and ensuring robust structure
    const challenges: Challenge[] = (json.challenges || []).map((c: any, index: number) => ({
      id: `gen-${Date.now()}-${index}`,
      type: c.type as ChallengeType,
      question: c.question,
      options: c.options.map((o: any) => ({ ...o, id: o.id || `opt-${Math.random()}` })),
      correctOptionId: c.correctOptionId,
      correctOrder: c.correctOrder
    }));

    return challenges;
  } catch (error) {
    console.error("Failed to generate challenges:", error);
    // Fallback static content in case of API failure
    return [
      {
        id: "fallback-1",
        type: ChallengeType.SELECT_MATCH,
        question: `How do you say "Hello" in ${language}?`,
        options: [
          { id: "1", text: "Hola" },
          { id: "2", text: "Adios" },
          { id: "3", text: "Por favor" }
        ],
        correctOptionId: "1"
      }
    ];
  }
};
