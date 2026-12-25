import { current } from "@/lib/auth";
export async function GET() {
  const u = await current();
  return Response.json(
    { admin: u?.role === "admin" },
    { status: !u ? 401 : u.role === "admin" ? 200 : 403 },
  );
}
