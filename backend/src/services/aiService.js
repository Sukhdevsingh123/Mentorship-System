import axios from "axios";

class GeminiService {
  constructor() {
    this.apiUrl =
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";
  }

  async generateSummary(reviewText) {
    try {
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        throw new Error("Gemini API key missing");
      }

      const prompt = `
You are an AI assistant.

Convert the following mentor review into EXACTLY 3 short actionable bullet points.

RULES:
- Each point must be under 12 words
- No numbering
- No extra explanation
- Output MUST be valid JSON only

FORMAT:
{
  "points": ["point1", "point2", "point3"]
}

REVIEW:
${reviewText}
`;

      const response = await axios.post(
        `${this.apiUrl}?key=${apiKey}`,
        {
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
        }
      );

      const text =
        response.data?.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!text) throw new Error("No response from AI");

      const clean = text.replace(/```json|```/g, "").trim();

      const parsed = JSON.parse(clean);

      return parsed.points.slice(0, 3);
    } catch (error) {
      console.error("AI Error:", error.message);


      return [
        "Improve consistency",
        "Focus on weak areas",
        "Revise regularly",
      ];
    }
  }
}

export default new GeminiService();
