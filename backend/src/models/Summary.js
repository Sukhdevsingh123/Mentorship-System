import mongoose from "mongoose";

const summarySchema = new mongoose.Schema({
  studentId: {
    type: String,
    required: true,
  },
  reviewId: {
    type: String,
    required: true,
  },
  summary: [String], 
  generatedAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Summary", summarySchema);
