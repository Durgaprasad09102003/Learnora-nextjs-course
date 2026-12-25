import Link from "next/link";
// Use a real route so reload and browser history still work.
export default function Example02() {
  return <Link href="/gallery/photo/1">Full photo</Link>;
}
