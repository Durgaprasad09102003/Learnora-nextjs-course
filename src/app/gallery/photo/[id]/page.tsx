import Image from "next/image";
import { notFound } from "next/navigation";
export default async function Photo({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!["1", "2", "3"].includes(id)) notFound();
  return (
    <Image
      width={960}
      height={600}
      src={"/images/" + id + ".png"}
      alt={"Mountain view " + id}
    />
  );
}
