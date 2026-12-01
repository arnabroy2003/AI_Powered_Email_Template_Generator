const groq = require("../config/aiClient");

async function generateEmail({
  purpose,
  recipient_name,
  tone
}) {
  const prompt = `
Generate a short, customer-friendly email.

Recipient name: ${recipient_name}
Purpose: ${purpose}
Tone: ${tone}

Instructions:
- Start with a suitable greeting.
- Clearly communicate the purpose.
- Keep the email concise.
- Use the requested tone.
- Include a suitable closing.
- Return only the email body.
- Do not include explanations or markdown.
`;

  const startTime = Date.now();

  const response = await groq.chat.completions.create({
    model: process.env.GROQ_MODEL,
    messages: [
      {
        role: "system",
        content:
          "You are a professional email writing assistant."
      },
      {
        role: "user",
        content: prompt
      }
    ],
    temperature: 0.7,
    max_completion_tokens: 300
  });

  const responseTime = Date.now() - startTime;

  const email =
    response.choices[0]?.message?.content?.trim();

  if (!email) {
    throw new Error("AI returned an empty email.");
  }

  console.log(
    `[${new Date().toISOString()}] ` +
    `Groq response time: ${responseTime} ms`
  );

  return {
    email,
    response_time_ms: responseTime
  };
}

module.exports = { generateEmail };
