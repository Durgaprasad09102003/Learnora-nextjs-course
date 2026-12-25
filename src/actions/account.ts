"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { randomInt } from "node:crypto";
import { z } from "zod";
import { mail } from "@/lib/email";
import { email, password } from "@/lib/validation";
import { current, start, digest, token, newUser, allowed } from "@/lib/auth";
import { add, list, change } from "@/services/db";
import { demo } from "@/lib/mongodb";
export async function logout() {
  const u = await current();
  if (u)
    await change("User", { id: u.id, session: u.session }, { session: "" });
  (await cookies()).delete("learnora");
  redirect("/login");
}
export async function account(mode: string, previous: string, form: FormData) {
  const data = Object.fromEntries(form);
  const parsed = email.safeParse(data.email);
  if (!parsed.success) return "Enter a valid email.";
  const address = parsed.data;
  if (!allowed(mode + address) || !allowed("global", 300))
    return "Try again in ten minutes.";
  const pass = password.safeParse(data.password);
  if (["register", "login", "reset-password"].includes(mode) && !pass.success)
    return "Use 12–72 bytes for your password.";
  let next = "/profile";
  try {
    if (mode === "contact") {
      const message = z.string().trim().min(3).max(2000).parse(data.message);
      await add("Contact", {
        id: crypto.randomUUID(),
        email: address,
        message,
      });
      await mail(
        process.env.EMAIL_FROM || "classroom@localhost",
        "Contact form",
        address + " — " + message,
      );
      return "Message saved and sent.";
    }
    let [u] = await list("User", { email: address });
    if (mode === "login") {
      if (
        !u ||
        !u.verified ||
        u.blocked ||
        !u.hash ||
        !(await bcrypt.compare(pass.data!, u.hash))
      )
        return "Check your details and verify your email.";
      await start(u);
    } else if (mode === "verify-email" || mode === "reset-password") {
      const reset = mode === "reset-password";
      const value = String(data.code);
      if (
        !u ||
        u.until <= Date.now() ||
        u.purpose !== (reset ? "reset" : "verify") ||
        u.code !== digest(value)
      )
        return "Invalid or expired code.";
      const patch = reset
        ? {
            hash: await bcrypt.hash(pass.data!, 12),
            session: "",
            verified: true,
          }
        : { verified: true };
      if (
        !(await change(
          "User",
          { id: u.id, code: u.code, until: u.until },
          { ...patch, code: "", until: 0, purpose: "" },
        ))
      )
        return "Code already used.";
      next = "/login";
    } else if (["register", "resend", "forgot-password"].includes(mode)) {
      const reset = mode === "forgot-password";
      if (mode === "register" && !u) {
        u = newUser(address, await bcrypt.hash(pass.data!, 12));
        await add("User", u);
      }
      if (u && (reset || !u.verified)) {
        const raw = reset ? token() : String(randomInt(10000000, 100000000));
        await change(
          "User",
          { id: u.id },
          {
            code: digest(raw),
            until: Date.now() + 600000,
            purpose: reset ? "reset" : "verify",
          },
        );
        await mail(
          address,
          reset ? "Reset password" : "Verify email",
          "Learnora · Your single-use code expires in ten minutes. " + raw,
        );
      }
      return (
        "If eligible, check " +
        (demo ? "the server terminal [LOCAL EMAIL DEMO]" : "your email") +
        " for a code."
      );
    } else return "Unknown form.";
  } catch {
    return "Request failed. Check your input and server configuration.";
  }
  redirect(next);
}
