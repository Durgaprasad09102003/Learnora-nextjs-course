import { z } from "zod";
import Reload from "./Reload";
export const dynamic = "force-dynamic";
export default async function Users() {
  let names = ["Ada", "Lin"],
    source = "Local fallback";
  try {
    const r = await fetch("https://jsonplaceholder.typicode.com/users", {
      signal: AbortSignal.timeout(3000),
    });
    if (r.ok) {
      names = z
        .array(z.object({ name: z.string() }))
        .parse(await r.json())
        .map((u) => u.name);
      source = "Public API";
    }
  } catch {}
  return (
    <>
      <h1>{source}</h1>
      {names.map((x) => (
        <p key={x}>{x}</p>
      ))}
      <Reload />
    </>
  );
}
