import { list } from "@/services/db";
export async function GET() {
  return Response.json(await list("Product"));
}
