import Link from "next/link";
// Use a real route so reload and browser history still work.
export default function Example03() {
  return <Link href="/gallery/photo/99">Unknown photo</Link>;
}
