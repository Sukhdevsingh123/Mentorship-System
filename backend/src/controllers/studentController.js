import Student from "../models/Student.js";

export const getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.json({ students });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};