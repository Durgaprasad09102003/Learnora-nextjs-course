import { current } from "@/lib/auth";
import { list, change, add } from "./db";
import { student } from "@/lib/validation";
import { demo } from "@/lib/mongodb";
export async function students(request: Request, id?: string) {
  const reply = (message: string, status: number) =>
    Response.json({ message }, { status });
  try {
    const owner = (await current())?.id || (demo ? "classroom" : "");
    if (!owner) return reply("Sign in", 401);
    const { method, headers } = request;
    if (
      method !== "GET" &&
      headers.get("origin") &&
      headers.get("origin") !==
        (process.env.APP_URL || new URL(request.url).origin)
    )
      return reply("Origin rejected", 403);
    const q = new URL(request.url).searchParams.get("q")?.toLowerCase() || "";
    const where = { owner, ...(id ? { id } : {}) };
    if (method === "GET") {
      const rows = await list("Student", where);
      return id
        ? rows.length
          ? Response.json(rows[0])
          : reply("Missing", 404)
        : Response.json(rows.filter((x) => x.name.toLowerCase().includes(q)));
    }
    if (method === "DELETE" && id)
      return (await change("Student", where))
        ? reply("Deleted", 200)
        : reply("Missing", 404);
    const body = await request.json().catch(() => null);
    if (method === "POST") {
      const data = student.safeParse(body);
      if (!data.success) return reply("Check name and grade", 400);
      const row = { owner, id: crypto.randomUUID(), ...data.data };
      await add("Student", row);
      return Response.json(row, { status: 201 });
    }
    const parsed = (method === "PATCH" ? student.partial() : student).safeParse(
      body,
    );
    if (!id || !parsed.success || !Object.keys(parsed.data).length)
      return reply("Invalid fields", 400);
    return (await change("Student", where, parsed.data))
      ? reply("Updated", 200)
      : reply("Missing", 404);
  } catch {
    return reply("Storage unavailable", 500);
  }
}
