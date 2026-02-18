export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const { resume, jobDesc } = req.body;
  if (!resume || !jobDesc) return res.status(400).json({ error: "Missing fields" });

  const prompt = `You are a brutally honest hiring manager who has seen 10,000 resumes. Analyze this resume against the job description and give an honest, specific assessment.

RESUME:
${resume}

JOB DESCRIPTION:
${jobDesc}

Respond ONLY in this exact JSON format (no markdown, no explanation outside JSON):
{
  "score": <number 0-100>,
  "summary": "<2-3 sentence brutal honest verdict on this match>",
  "dealbreakers": ["<specific dealbreaker 1>", "<specific dealbreaker 2>", "<specific dealbreaker 3>"],
  "strengths": ["<genuine strength 1>", "<genuine strength 2>", "<genuine strength 3>"],
  "fixes": ["<specific actionable fix 1>", "<specific actionable fix 2>", "<specific actionable fix 3>"],
  "rewrite": "<Rewrite the resume summary/objective to match this job. 3-4 compelling sentences. Ready to copy-paste.>"
}`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 1000,
        messages: [{ role: "user", content: prompt }]
      })
    });

    const data = await response.json();
    const text = data.content?.map(i => i.text || "").join("") || "";
    const clean = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);
    res.status(200).json(parsed);
  } catch (err) {
    res.status(500).json({ error: "Analysis failed. Try again." });
  }
}
