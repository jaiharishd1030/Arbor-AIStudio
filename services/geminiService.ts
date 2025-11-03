
import { GoogleGenAI, Type } from "@google/genai";
import { type DiseaseDetectionResult } from '../types';

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result.split(',')[1]);
      }
    };
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
};

export const analyzePlantImage = async (imageFile: File): Promise<DiseaseDetectionResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const imagePart = await fileToGenerativePart(imageFile);

  const prompt = `Analyze this image of a plant leaf. Identify any diseases present. Provide the disease name, your confidence level as a percentage, a brief description of the disease, and a recommended treatment plan. If the plant appears healthy, state that.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: { parts: [imagePart, {text: prompt}] },
    config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                diseaseName: {
                    type: Type.STRING,
                    description: "Name of the detected plant disease. If healthy, state 'Healthy'."
                },
                confidence: {
                    type: Type.NUMBER,
                    description: "Confidence score (0-100) in the detection. If healthy, this should be 100."
                },
                description: {
                    type: Type.STRING,
                    description: "A brief description of the disease or the plant's healthy state."
                },
                treatment: {
                    type: Type.STRING,
                    description: "Recommended treatment plan for the disease. If healthy, provide a general care tip."
                }
            },
            required: ["diseaseName", "confidence", "description", "treatment"],
        },
    },
  });
  
  const jsonText = response.text.trim();
  try {
    return JSON.parse(jsonText) as DiseaseDetectionResult;
  } catch (e) {
    console.error("Failed to parse Gemini response:", jsonText);
    throw new Error("An error occurred while analyzing the image. The response was not valid JSON.");
  }
};
