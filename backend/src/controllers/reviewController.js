import Review from "../models/Review.js";
import Student from "../models/Student.js";
import User from "../models/User.js";

export const addReview = async (req, res) => {
  const { studentId, feedback } = req.body;
  
  const review = await Review.create({
    studentId,
    mentorId: req.user._id,
    mentorName: req.user.name,
    reviewText: feedback,
    feedback: feedback, 
  });

  res.json(review);
};

export const getStudentReviews = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user || user.role !== "student") {
      return res.status(404).json({ error: "Student not found" });
    }

    const student = await Student.findOne({ email: user.email });
    if (!student) {
      return res.status(404).json({ error: "Student record not found" });
    }

    const reviews = await Review.find({
      studentId: student.studentId,
    });

    const normalizedReviews = reviews.map(review => ({
      ...review.toObject(),
      feedback: review.reviewText || review.feedback 
    }));

    res.json(normalizedReviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};