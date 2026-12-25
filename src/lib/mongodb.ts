import "server-only";
import mongoose from "mongoose";
export const demo = process.env.DEMO_MODE !== "false";
let connection: Promise<typeof mongoose> | undefined;
export async function connect() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw Error("Missing MONGODB_URI");
  return (connection ??= mongoose
    .connect(uri, { serverSelectionTimeoutMS: 5000 })
    .catch((err) => {
      connection = undefined;
      throw err;
    }));
}
