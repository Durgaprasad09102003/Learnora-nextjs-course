import "server-only";
import { cookies } from "next/headers";
import { randomBytes, createHash } from "node:crypto";
import { list, change } from "@/services/db";
import { demo } from "./mongodb";
import type { User } from "@/types/records";
export const token = () => randomBytes(32).toString("hex");
export const digest = (x: string) =>
  createHash("sha256").update(x).digest("hex");
export const options = {
  httpOnly: true,
  secure: !demo || process.env.APP_URL?.startsWith("https://"),
  sameSite: "lax" as const,
  path: "/",
  maxAge: 86400,
};
export async function current() {
  const value = (await cookies()).get("learnora")?.value;
  if (!value) return null;
  const [u] = await list("User", { session: digest(value) });
  return u && !u.blocked && u.expiry > Date.now() ? u : null;
}
export async function start(user: User) {
  if (user.blocked || !user.verified) throw Error("Access denied");
  const raw = token();
  if (
    !(await change(
      "User",
      { id: user.id, hash: user.hash, blocked: false },
      { session: digest(raw), expiry: Date.now() + 86400000 },
    ))
  )
    throw Error("Account changed");
  (await cookies()).set("learnora", raw, options);
}
export async function admin() {
  const u = await current();
  if (u?.role !== "admin") throw Error("Forbidden");
  return u;
}
export function newUser(email: string, hash: string, verified = false): User {
  return {
    id: crypto.randomUUID(),
    email,
    hash,
    verified,
    name: email.split("@")[0],
    role: email === process.env.ADMIN_EMAIL?.toLowerCase() ? "admin" : "user",
    session: "",
    expiry: 0,
    code: "",
    until: 0,
    purpose: "",
    image: "",
    blocked: false,
  };
}
const limits = new Map<string, number[]>();
export function allowed(key: string, max = 6) {
  const now = Date.now(),
    hits = (limits.get(key) || []).filter((x) => now - x < 600000);
  if (hits.length >= max) return false;
  limits.set(key, [...hits, now]);
  return true;
}
