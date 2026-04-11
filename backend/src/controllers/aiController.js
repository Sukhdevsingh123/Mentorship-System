import aiService from "../services/aiService.js";
import Summary from "../models/Summary.js";

export const generateSummary = async (req, res) => {
  try {
    const { text, studentId, reviewId } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Review text is required" });
    }

    const summary = await aiService.generateSummary(text);

    const summaryRecord = await Summary.create({
      studentId,
      reviewId,
      summary,
    });

    console.log("Summary stored in DB:", summaryRecord);

    res.json({ summary, summaryId: summaryRecord._id });
  } catch (error) {
    console.error("AI Controller Error:", error.message);
    res.status(500).json({ error: "Failed to generate AI summary" });
  }
};

export const getStudentSummaries = async (req, res) => {
  try {
    const { studentId } = req.params;
    
    const summaries = await Summary.find({ studentId })
      .sort({ generatedAt: -1 })
      .limit(10); 

    res.json(summaries);
  } catch (error) {
    console.error("Error fetching summaries:", error.message);
    res.status(500).json({ error: "Failed to fetch summaries" });
  }
};