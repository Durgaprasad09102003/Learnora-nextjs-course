"use client";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { account } from "@/actions/account";
import Link from "next/link";
function Submit() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? "Sending…" : "Submit"}
    </button>
  );
}
export default function AccountForm({ mode }: { mode: string }) {
  const [message, action] = useActionState(account.bind(null, mode), "");
  return (
    <>
      <h1 className="capitalize">{mode.replaceAll("-", " ")}</h1>
      <form action={action}>
        <input
          aria-label="Email"
          required
          type="email"
          name="email"
          placeholder="Email"
        />
        {mode === "contact" && (
          <textarea
            required
            name="message"
            placeholder="Message"
            aria-label="Message"
          />
        )}
        {["verify-email", "reset-password"].includes(mode) && (
          <input required aria-label="Code" name="code" placeholder="Code" />
        )}
        {["login", "register", "reset-password"].includes(mode) && (
          <input
            type="password"
            name="password"
            required
            minLength={12}
            placeholder="Password (12+ characters)"
            aria-label="Password"
          />
        )}
        <Submit />
      </form>
      <p role="status">{message}</p>
      <div className="flex flex-wrap gap-5">
        {[
          "register",
          "verify-email",
          "resend",
          "login",
          "forgot-password",
          "reset-password",
          "profile",
        ].map((x) => (
          <Link key={x} href={"/" + x}>
            {x}
          </Link>
        ))}
      </div>
    </>
  );
}
