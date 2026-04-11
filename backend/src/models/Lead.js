import mongoose from "mongoose";

const leadSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  targetYear: String,
});

export default mongoose.model("Lead", leadSchema);