
import { GoogleGenAI } from "@google/genai";

const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing in backend .env");
  }

  return new GoogleGenAI({ apiKey });
};

const implementationPlanSchema = {
  type: "OBJECT",
  properties: {
    title: {
      type: "STRING",
    },
    summary: {
      type: "STRING",
    },
    estimatedDays: {
      type: "INTEGER",
    },
    tasks: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          title: { type: "STRING" },
          description: { type: "STRING" },
          priority: {
            type: "STRING",
            enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"],
          },
          estimatedHours: { type: "INTEGER" },
          dependencies: {
            type: "ARRAY",
            items: { type: "INTEGER" },
          },
        },
        required: [
          "title",
          "description",
          "priority",
          "estimatedHours",
          "dependencies",
        ],
      },
    },
  },
  required: ["title", "summary", "estimatedDays", "tasks"],
};

export const generateImplementationPlan = async (structuredRequirements) => {
  if (
    !structuredRequirements ||
    !Array.isArray(structuredRequirements.requirements) ||
    structuredRequirements.requirements.length === 0
  ) {
    throw new Error("Valid structured customer requirements are required");
  }

  const ai = getGeminiClient();

  const prompt = `
You are an expert enterprise software implementation planner.

Generate a practical implementation plan from the customer requirements.

CUSTOMER REQUIREMENTS:
${JSON.stringify(structuredRequirements, null, 2)}

RULES:
1. Generate tasks only from the supplied customer requirements.
2. Never invent additional customer requirements.
3. Break complex requirements into practical implementation tasks.
4. Assign realistic priorities and estimated hours.
5. Dependencies must reference task indexes starting from 0.
6. A task cannot depend on itself.
7. Do not create circular dependencies.
8. Tasks with no dependencies must have an empty dependencies array.
9. estimatedDays must be a positive integer.
10. Return only structured JSON matching the supplied schema.
11. This is a proposal only. Do not execute any action or configuration change.

Generate a clear, logically ordered implementation plan.
`;

  const response = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
    contents: prompt,
    config: {
      temperature: 0.2,
      responseMimeType: "application/json",
      responseJsonSchema: implementationPlanSchema,
    },
  });

  if (!response.text) {
    throw new Error("Gemini returned an empty implementation plan");
  }

  let plan;

  try {
    plan = JSON.parse(response.text);
  } catch {
    throw new Error("Gemini returned invalid implementation plan JSON");
  }

  validateImplementationPlan(plan);

  return plan;
};

const validateImplementationPlan = (plan) => {
  if (
    !plan ||
    typeof plan.title !== "string" ||
    !plan.title.trim() ||
    typeof plan.summary !== "string" ||
    !plan.summary.trim() ||
    !Number.isInteger(plan.estimatedDays) ||
    plan.estimatedDays <= 0 ||
    !Array.isArray(plan.tasks) ||
    plan.tasks.length === 0
  ) {
    throw new Error("Invalid implementation plan structure");
  }

  const taskCount = plan.tasks.length;

  plan.tasks.forEach((task, index) => {
    if (
      !task ||
      typeof task.title !== "string" ||
      !task.title.trim() ||
      typeof task.description !== "string" ||
      !task.description.trim() ||
      !["LOW", "MEDIUM", "HIGH", "CRITICAL"].includes(task.priority) ||
      !Number.isInteger(task.estimatedHours) ||
      task.estimatedHours <= 0 ||
      !Array.isArray(task.dependencies)
    ) {
      throw new Error(`Invalid implementation task at index ${index}`);
    }

    for (const dependency of task.dependencies) {
      if (
        !Number.isInteger(dependency) ||
        dependency < 0 ||
        dependency >= taskCount ||
        dependency === index
      ) {
        throw new Error(
          `Invalid dependency in implementation task ${index}`
        );
      }
    }

    if (new Set(task.dependencies).size !== task.dependencies.length) {
      throw new Error(`Duplicate dependency in implementation task ${index}`);
    }
  });

  // Detect circular dependencies using DFS.
  const visited = new Set();
  const visiting = new Set();

  const checkCycle = (index) => {
    if (visiting.has(index)) {
      throw new Error("Circular task dependencies detected");
    }

    if (visited.has(index)) return;

    visiting.add(index);

    for (const dependency of plan.tasks[index].dependencies) {
      checkCycle(dependency);
    }

    visiting.delete(index);
    visited.add(index);
  };

  for (let index = 0; index < taskCount; index++) {
    checkCycle(index);
  }
};
