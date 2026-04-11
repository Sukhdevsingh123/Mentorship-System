import express from "express";
import { generateSummary, getStudentSummaries } from "../controllers/aiController.js";

const router = express.Router();

router.post("/summary", generateSummary);
router.get("/summaries/:studentId", getStudentSummaries);

export default router;