import mongoose, { Schema, type Model } from "mongoose";
const schema = new Schema(
  {
    id: { type: String, unique: true, required: true },
    email: { type: String, unique: true },
    hash: String,
    verified: Boolean,
    blocked: Boolean,
    name: String,
    role: String,
    session: String,
    expiry: Number,
    code: String,
    until: Number,
    purpose: String,
    image: String,
  },
  { id: false },
);
const User: Model<Record<string, unknown>> =
  mongoose.models.User || mongoose.model("User", schema);
export default User;
