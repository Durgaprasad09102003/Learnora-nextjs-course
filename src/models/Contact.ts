import mongoose, { Schema, type Model } from "mongoose";
const schema = new Schema(
  {
    id: { type: String, unique: true, required: true },
    email: String,
    message: String,
  },
  { id: false },
);
const Contact: Model<Record<string, unknown>> =
  mongoose.models.Contact || mongoose.model("Contact", schema);
export default Contact;
