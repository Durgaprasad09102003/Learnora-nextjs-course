"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { admin, current } from "@/lib/auth";
import { add, list, change } from "@/services/db";
import { product } from "@/lib/validation";
export async function manage(form: FormData) {
  const u = await admin(),
    id = String(form.get("id") || ""),
    op = form.get("op");
  if (op === "block" && id !== u.id) {
    const [target] = await list("User", { id });
    if (target)
      await change("User", { id }, { blocked: !target.blocked, session: "" });
  }
  if (op === "ship") await change("Order", { id }, { status: "Shipped" });
  if (op === "delete") await change("Product", { id });
  if (op === "save") {
    const data = product.parse(Object.fromEntries(form));
    if (id) await change("Product", { id }, data);
    else await add("Product", { ...data, id: crypto.randomUUID() });
  }
  revalidatePath("/admin");
  revalidatePath("/shop");
  revalidatePath("/cache");
}
export async function profile(form: FormData) {
  const user = await current();
  if (!user) redirect("/login");
  await change(
    "User",
    { id: user.id },
    { name: z.string().trim().min(1).max(60).parse(form.get("name")) },
  );
  revalidatePath("/profile");
}
export async function checkout(ids: string[]) {
  const user = await current();
  if (!user) return "Sign in before checkout.";
  const parsed = z.array(z.string().max(64)).min(1).max(100).safeParse(ids);
  if (!parsed.success) return "Choose 1–100 items.";
  const products = await list("Product");
  const items = parsed.data.map((id) => products.find((p) => p.id === id));
  if (items.some((x) => !x)) return "A product changed. Reload.";
  await add("Order", {
    id: crypto.randomUUID(),
    owner: user.id,
    total: items.reduce((a, p) => a + p!.price, 0),
    items: items.map((x) => x!.name).join(", "),
    status: "Demo order",
  });
  return "Order placed";
}
