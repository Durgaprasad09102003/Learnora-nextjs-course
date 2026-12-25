import Link from "next/link";
// Use a real route so reload and browser history still work.
export default function Example03() {
  return <Link href="/api/students/invalid">Inspect errors</Link>;
}
