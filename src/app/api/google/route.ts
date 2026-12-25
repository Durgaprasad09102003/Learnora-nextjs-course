import { cookies } from "next/headers";
import { options, token, newUser, start } from "@/lib/auth";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { add, list } from "@/services/db";
import { email } from "@/lib/validation";
const keys = createRemoteJWKSet(
  new URL("https://www.googleapis.com/oauth2/v3/certs"),
);
export async function GET(request: Request) {
  const client_id = process.env.AUTH_GOOGLE_ID,
    client_secret = process.env.AUTH_GOOGLE_SECRET,
    redirect_uri = process.env.APP_URL + "/api/google",
    jar = await cookies(),
    q = new URL(request.url).searchParams;
  if (!client_id || !client_secret || !process.env.APP_URL)
    return new Response("Configure Google OAuth in .env.local", {
      status: 503,
    });
  const code = q.get("code");
  if (!code) {
    const state = token();
    jar.set("oauth", state, { ...options, maxAge: 300 });
    return Response.redirect(
      "https://accounts.google.com/o/oauth2/v2/auth?" +
        new URLSearchParams({
          client_id,
          redirect_uri,
          state,
          response_type: "code",
          scope: "openid email",
        }),
    );
  }
  if (!q.get("state") || jar.get("oauth")?.value !== q.get("state"))
    return new Response("Invalid callback", { status: 400 });
  jar.delete("oauth");
  try {
    const r = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      body: new URLSearchParams({
        code,
        client_id,
        client_secret,
        redirect_uri,
        grant_type: "authorization_code",
      }),
    });
    const { payload } = await jwtVerify((await r.json()).id_token, keys, {
      issuer: ["https://accounts.google.com", "accounts.google.com"],
      audience: client_id,
    });
    if (payload.email_verified !== true) throw Error();
    const address = email.parse(payload.email);
    let [u] = await list("User", { email: address });
    if (!u) {
      u = newUser(address, "", true);
      await add("User", u);
    }
    if (u.hash)
      return new Response("Use your existing credentials.", { status: 409 });
    await start(u);
    return Response.redirect(process.env.APP_URL + "/profile");
  } catch {
    return new Response("Login failed", { status: 401 });
  }
}
