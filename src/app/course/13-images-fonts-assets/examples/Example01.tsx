import Link from "next/link";
// Use a real route so reload and browser history still work.
export default function Example01() {
  return <Link href="/images/1.png">Local asset</Link>;
}
