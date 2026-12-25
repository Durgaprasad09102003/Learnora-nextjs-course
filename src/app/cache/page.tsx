import { unstable_cache, revalidatePath } from "next/cache";
import { list } from "@/services/db";
export const dynamic = "force-dynamic";
const cached = unstable_cache(
  async () => ({
    at: new Date().toISOString(),
    products: await list("Product"),
  }),
  ["catalog"],
  { revalidate: 60 },
);
export default async function Compare() {
  const snapshot = await cached();
  async function refresh() {
    "use server";
    revalidatePath("/cache");
  }
  return (
    <>
      <h1>Catalogue clocks</h1>
      <p>
        Cached {snapshot.at} · {snapshot.products.map((x) => x.name).join(", ")}
      </p>
      <p>
        Fresh {new Date().toISOString()} ·{" "}
        {(await list("Product")).map((x) => x.name).join(", ")}
      </p>
      <form action={refresh}>
        <button>Revalidate</button>
      </form>
    </>
  );
}
