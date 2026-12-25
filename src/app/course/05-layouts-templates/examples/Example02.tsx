import Link from "next/link";
// Use a real route so reload and browser history still work.
export default function Example02() {
  return (
    <aside>
      <Link href="/dashboard">Overview</Link>
    </aside>
  );
}
