import Link from "next/link";
import products from "@/data/products";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  return (
    <>
      <h1>Equipment</h1>
      {products
        .filter((x) => x.name.includes(q || ""))
        .map((x) => (
          <Link className="card" key={x.id} href={"/products/" + x.id}>
            {x.name} · ${x.price / 100}
          </Link>
        ))}
    </>
  );
}
