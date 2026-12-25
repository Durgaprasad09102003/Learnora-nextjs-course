import "server-only";
import nodemailer from "nodemailer";
import { demo } from "./mongodb";
export async function mail(to: string, subject: string, text: string) {
  if (demo) {
    if (process.env.LEARNORA_TEST === "1")
      (await import("node:fs")).writeFileSync(".learnora-test/mail.txt", text);

    console.info("[LOCAL EMAIL DEMO]", subject, to, text);
    return;
  }
  const port = Number(process.env.SMTP_PORT);
  await nodemailer
    .createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      requireTLS: true,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
    })
    .sendMail({ from: process.env.EMAIL_FROM, to, subject, text });
}
