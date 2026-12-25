import mongoose, { Schema, type Model } from "mongoose";
const schema = new Schema(
  {
    id: { type: String, unique: true, required: true },
    name: String,
    category: String,
    image: String,
    price: { type: Number, min: 1 },
  },
  { id: false },
);
const Product: Model<Record<string, unknown>> =
  mongoose.models.Product || mongoose.model("Product", schema);
export default Product;
