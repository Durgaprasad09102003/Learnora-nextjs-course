import products from "@/data/products";
import { notFound } from "next/navigation";
type Props = { params: Promise<{ id: string }> };
export function generateStaticParams() {
  return products.map(({ id }) => ({ id }));
}
async function lookup({ params }: Props) {
  const { id } = await params;
  return products.find((x) => x.id === id) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return { title: (await lookup(props)).name };
}
export default async function Detail(props: Props) {
  const p = await lookup(props);
  return (
    <article>
      <h1>{p.name}</h1>
      {p.category} · USD {p.price / 100}
    </article>
  );
}
