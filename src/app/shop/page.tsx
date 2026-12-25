import { list } from "@/services/db";
import Store from "./Store";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Field Supply",
  description: "Discover outdoor and studio essentials.",
};
export default async function Shop() {
  return <Store products={await list("Product")} />;
}
