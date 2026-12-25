import { v2 as cloud } from "cloudinary";
import sharp from "sharp";
import { current } from "@/lib/auth";
import { change } from "@/services/db";
export async function POST(request: Request) {
  const user = await current();
  if (!user) return new Response("Login required", { status: 401 });
  if (
    request.headers.get("origin") !==
    (process.env.APP_URL || new URL(request.url).origin)
  )
    return new Response("Forbidden", { status: 403 });
  if (!process.env.CLOUDINARY_API_SECRET)
    return new Response("Preview mode only", { status: 503 });
  cloud.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
  const public_id = "learnora/" + user.id;
  try {
    let image = "";
    if (request.method === "DELETE") await cloud.uploader.destroy(public_id);
    else {
      if (Number(request.headers.get("content-length") || Infinity) > 530000)
        return new Response("Too large", { status: 413 });
      const file = (await request.formData()).get("photo");
      if (!(file instanceof File) || file.size > 524288) throw Error();
      const input = sharp(Buffer.from(await file.arrayBuffer()), {
        limitInputPixels: 16000000,
      });
      const meta = await input.metadata();
      if (
        !["png", "jpeg"].includes(meta.format) ||
        file.type !== "image/" + meta.format
      )
        throw Error();
      const bytes = await input
        .resize(640, 640, { fit: "inside" })
        .jpeg()
        .toBuffer();
      image = (
        await cloud.uploader.upload(
          "data:image/jpeg;base64," + bytes.toString("base64"),
          { public_id, overwrite: true },
        )
      ).secure_url;
    }
    await change("User", { id: user.id }, { image });
    return new Response(image || "Deleted");
  } catch {
    return new Response("Could not process image", { status: 400 });
  }
}
export const DELETE = POST;
