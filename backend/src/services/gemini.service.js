
import { GoogleGenAI } from "@google/genai";

const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing in backend .env");
  }

  return new GoogleGenAI({ apiKey });
};

const requirementSchema = {
  type: "OBJECT",
  properties: {
    summary: {
      type: "STRING",
      description: "Short summary of customer requirements",
    },
    priority: {
      type: "STRING",
      enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"],
    },
    modules: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    requirements: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          name: { type: "STRING" },
          description: { type: "STRING" },
          priority: {
            type: "STRING",
            enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"],
          },
        },
        required: ["name", "description", "priority"],
      },
    },
    missingInformation: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
  },
  required: [
    "summary",
    "priority",
    "modules",
    "requirements",
    "missingInformation",
  ],
};

export const analyzeCustomerRequirements = async (documentText) => {
  if (!documentText || typeof documentText !== "string") {
    throw new Error("Valid document text is required");
  }

  if (documentText.length > 50000) {
    throw new Error("Document text exceeds the 50000 character limit");
  }

  const ai = getGeminiClient();

  const prompt = `
You are an enterprise software implementation analyst.

Analyze the following customer requirement document.

Extract:
1. A short summary.
2. Overall implementation priority.
3. Required software modules.
4. Individual requirements with descriptions and priorities.
5. Missing or unclear information that needs clarification.

Rules:
- Use only information supported by the document.
- Do not invent customer requirements.
- If information is unclear, mention it in missingInformation.
- Do not execute any action or make configuration changes.
- Return valid structured JSON matching the supplied schema.

CUSTOMER DOCUMENT:
${documentText}
`;

  const response = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL || "gemini-3.8-flash",
    contents: prompt,
    config: {
      temperature: 0.2,
      responseMimeType: "application/json",
      responseJsonSchema: requirementSchema,
    },
  });

  if (!response.text) {
    throw new Error("Gemini returned an empty response");
  }

  let structuredRequirements;

  try {
    structuredRequirements = JSON.parse(response.text);
  } catch {
    throw new Error("Gemini returned invalid JSON");
  }

  if (
    !structuredRequirements.summary ||
    !Array.isArray(structuredRequirements.modules) ||
    !Array.isArray(structuredRequirements.requirements) ||
    !Array.isArray(structuredRequirements.missingInformation)
  ) {
    throw new Error("Gemini returned an invalid requirement structure");
  }

  return structuredRequirements;
};
