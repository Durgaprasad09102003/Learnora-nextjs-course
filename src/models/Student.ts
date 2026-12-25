import mongoose, { Schema, type Model } from "mongoose";
const schema = new Schema(
  {
    id: { type: String, unique: true, required: true },
    name: { type: String, required: true },
    grade: { type: Number, min: 1, max: 12 },
    owner: { type: String, index: true },
  },
  { id: false },
);
const Student: Model<Record<string, unknown>> =
  mongoose.models.Student || mongoose.model("Student", schema);
export default Student;
