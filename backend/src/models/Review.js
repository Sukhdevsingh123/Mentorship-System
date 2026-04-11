import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  studentId: String,
  mentorId: String,
  mentorName: String,
  reviewText: String,
  feedback: String, 
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Review", reviewSchema);