import { current } from "@/lib/auth";
import { logout } from "@/actions/account";
import { profile } from "@/actions/shop";
import { list } from "@/services/db";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
export default async function Profile() {
  const user = await current();
  if (!user) redirect("/login");
  return (
    <>
      <h1>Welcome, {user.name}</h1>
      {user.image && (
        <Image alt="Profile" src={user.image} width={100} height={100} />
      )}
      <Link href="/upload">Change photo</Link> · <Link href="/shop">Store</Link>
      <form action={profile}>
        <input aria-label="Display name" name="name" defaultValue={user.name} />
        <button>Save profile</button>
      </form>
      <form action={logout}>
        <button>Log out</button>
      </form>
      <h2>Order history</h2>
      {(await list("Order", { owner: user.id })).map((x) => (
        <p key={x.id}>
          {x.items} · USD {x.total / 100} · {x.status}
        </p>
      ))}
    </>
  );
}
