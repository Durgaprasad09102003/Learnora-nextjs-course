"use client";
import { useState, useTransition } from "react";
import type { Product } from "@/types/records";
import Image from "next/image";
import Link from "next/link";
import { checkout } from "@/actions/shop";
export default function Store({ products }: { products: Product[] }) {
  const [cart, set] = useState<string[]>([]),
    [wish, like] = useState<string[]>([]),
    [q, search] = useState(""),
    [cat, filter] = useState(""),
    [asc, sort] = useState(true),
    [message, tell] = useState(""),
    [busy, start] = useTransition();
  return (
    <>
      <small>Field Supply / Demo store</small>
      <h1>Everyday essentials</h1>
      <Link href="/profile">Account & orders</Link> ·{" "}
      <Link href="/admin">Admin</Link>
      <form onSubmit={(e) => e.preventDefault()}>
        <input
          aria-label="Search products"
          placeholder="Search products"
          onChange={(e) => search(e.target.value)}
        />
        <select aria-label="Category" onChange={(e) => filter(e.target.value)}>
          <option value="">All categories</option>
          {Array.from(new Set(products.map((p) => p.category))).map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        <button type="button" onClick={() => sort(!asc)}>
          Price {asc ? "↑" : "↓"}
        </button>
      </form>
      <div className="cards">
        {products
          .filter(
            (x) =>
              (!cat || x.category === cat) &&
              x.name.toLowerCase().includes(q.toLowerCase()),
          )
          .sort((a, b) => (a.price - b.price) * (asc ? 1 : -1))
          .map((p) => (
            <article className="card" key={p.id}>
              <Image src={p.image} width={480} height={300} alt={p.name} />
              <h3>
                <Link href={"/shop/" + p.id}>{p.name}</Link>
              </h3>
              <p>USD {p.price / 100}</p>
              <button onClick={() => set([...cart, p.id])}>Add to cart</button>
              <button
                aria-pressed={wish.includes(p.id)}
                onClick={() =>
                  like(
                    wish.includes(p.id)
                      ? wish.filter((id) => id !== p.id)
                      : [...wish, p.id],
                  )
                }
              >
                Wishlist
              </button>
            </article>
          ))}
      </div>
      <h2>Wishlist</h2>
      {products
        .filter((x) => wish.includes(x.id))
        .map((x) => x.name)
        .join(", ") || "No favorites yet"}
      <h2>
        Cart · USD{" "}
        {cart.reduce(
          (a, id) => a + (products.find((p) => p.id === id)?.price || 0),
          0,
        ) / 100}
      </h2>
      {cart.map((id, i) => (
        <button key={i} onClick={() => set(cart.filter((_, j) => i !== j))}>
          Remove {products.find((p) => p.id === id)?.name}
        </button>
      ))}
      <button
        disabled={!cart.length || busy}
        onClick={() =>
          start(async () => {
            try {
              const result = await checkout(cart);
              tell(result);
              if (result === "Order placed") set([]);
            } catch {
              tell("Checkout unavailable");
            }
          })
        }
      >
        Demo checkout
      </button>
      <p role="status">{message}</p>
    </>
  );
}
