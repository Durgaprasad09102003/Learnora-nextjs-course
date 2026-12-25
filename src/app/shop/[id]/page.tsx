import { list } from "@/services/db";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
export default async function Detail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [p] = await list("Product", { id: (await params).id });
  if (!p) notFound();
  return (
    <>
      <Image src={p.image} width={480} height={300} alt={p.name} />
      <h1>{p.name}</h1>
      {p.category} · USD {p.price / 100}{" "}
      <Link href="/shop">Shop catalogue</Link>
    </>
  );
}
