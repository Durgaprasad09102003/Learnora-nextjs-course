import mongoose, { Schema, type Model } from "mongoose";
const schema = new Schema(
  {
    id: { type: String, unique: true, required: true },
    owner: { type: String, index: true },
    items: String,
    total: Number,
    status: String,
  },
  { id: false },
);
const Order: Model<Record<string, unknown>> =
  mongoose.models.Order || mongoose.model("Order", schema);
export default Order;
