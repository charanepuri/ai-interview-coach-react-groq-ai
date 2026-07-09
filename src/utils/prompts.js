export function buildQuestionPrompt(config) {
  return `
You are an expert interview coach.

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

Generate only questions.

No explanations.

No markdown.

Return ONLY valid JSON.

Format:

{
  "questions":[
    {
      "id":1,
      "question":"..."
    }
  ]
}
`;
}





export function buildEvaluationPrompt(question, answer) {
  return `
You are an expert interviewer.

Evaluate the answer.

Question:

${question}

Candidate Answer:

${answer}

Return ONLY JSON.

{
"score":8,
"strengths":[
"..."
],
"weaknesses":[
"..."
],
"improvements":[
"..."
],
"idealAnswer":"..."
}
`;
}