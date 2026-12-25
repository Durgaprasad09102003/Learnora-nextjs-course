import { current } from "@/lib/auth";
import { list } from "@/services/db";
import { manage } from "@/actions/shop";
import Link from "next/link";
export default async function Admin() {
  const user = await current();
  if (user?.role !== "admin") return <h1>Admin access required</h1>;
  const [users, orders, products] = await Promise.all([
    list("User"),
    list("Order"),
    list("Product"),
  ]);
  return (
    <>
      <h1>Store admin</h1>
      <p>
        {users.length} accounts · {orders.length} orders · {products.length}{" "}
        products · USD {orders.reduce((sum, x) => sum + x.total, 0) / 100}
      </p>
      <Link href="/upload">Upload a product image and copy its URL</Link>
      <h2>Products</h2>
      {[
        {
          id: "",
          name: "",
          price: 100,
          image: "/images/1.png",
          category: "Outdoor",
        },
        ...products,
      ].map((x) => (
        <form action={manage} key={x.id}>
          <input type="hidden" name="id" value={x.id} />
          {(["name", "price", "category", "image"] as const).map((k) => (
            <label key={k}>
              {k === "price" ? "Price in cents" : k}
              <input required name={k} defaultValue={x[k]} />
            </label>
          ))}
          <button name="op" value="save">
            {x.id ? "Update" : "Add"}
          </button>
          {x.id && (
            <button name="op" value="delete">
              Delete
            </button>
          )}
        </form>
      ))}
      <h2>Accounts</h2>
      {users.map((x) => (
        <form key={x.id} action={manage}>
          {x.email} · {x.role}
          <input type="hidden" name="id" value={x.id} />
          {x.id !== user.id && (
            <button name="op" value="block">
              {x.blocked ? "Enable" : "Block"}
            </button>
          )}
        </form>
      ))}
      <h2>Orders</h2>
      {orders.map((x) => (
        <form action={manage} key={x.id}>
          {x.items} · {x.status}
          <input name="id" type="hidden" value={x.id} />
          <button name="op" value="ship">
            Mark shipped
          </button>
        </form>
      ))}
    </>
  );
}
