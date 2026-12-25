import Link from "next/link";
// Use a real route so reload and browser history still work.
export default function Example02() {
  return <Link href="/render/live">Request time</Link>;
}
