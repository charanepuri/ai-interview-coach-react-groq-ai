import axios from "axios";

const API_KEY = import.meta.env.VITE_GROQ_API_KEY;

const BASE_URL = "https://api.groq.com/openai/v1/chat/completions";

const MODEL = "llama-3.3-70b-versatile";

const groq = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${API_KEY}`,
    "Content-Type": "application/json",
  },
});

/**
 * Extract JSON from AI response
 */
function extractJSON(text) {
  try {
    return JSON.parse(text);
  } catch {
    const match = text.match(/\{[\s\S]*\}/);

    if (!match) {
      throw new Error("Invalid JSON response received from AI.");
    }

    return JSON.parse(match[0]);
  }
}

/**
 * Generic function to send prompt to Groq
 */
async function sendPrompt(prompt) {
  try {
    const response = await groq.post("", {
      model: MODEL,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.4,
    });

    const content = response.data.choices[0].message.content;

    return extractJSON(content);
  } catch (error) {
    console.error("Groq Error:", error);

    if (error.response) {
      throw new Error(
        error.response.data?.error?.message ||
          "Groq API request failed."
      );
    }

    throw new Error("Unable to connect to Groq API.");
  }
}

/**
 * Generate Interview Questions
 */
export async function generateQuestions(config) {
  const prompt = `
You are an expert interviewer.

Generate exactly ${config.totalQuestions} interview questions.

Language:
${config.language}

Interview Type:
${config.interviewType}

Job Role:
${config.jobRole}

Experience:
${config.experience}

Difficulty:
${config.difficulty}

Rules:

1. Return ONLY JSON.
2. Do NOT use markdown.
3. Do NOT explain anything.
4. Generate exactly ${config.totalQuestions} questions.

JSON Format:

{
  "questions": [
    {
      "id": 1,
      "question": "Tell me about yourself."
    }
  ]
}
`;

  return await sendPrompt(prompt);
}

/**
 * Evaluate User Answer
 */
export async function evaluateAnswer(question, answer) {
  const prompt = `
You are an experienced technical interviewer.

Question:

${question}

Candidate Answer:

${answer}

Evaluate the answer.

Return ONLY JSON.

JSON Format:

{
  "score": 8,
  "strengths": [
    "..."
  ],
  "weaknesses": [
    "..."
  ],
  "suggestions": [
    "..."
  ],
  "idealAnswer": "..."
}
`;

  return await sendPrompt(prompt);
}