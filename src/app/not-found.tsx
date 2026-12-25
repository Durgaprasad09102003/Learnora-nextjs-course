import Link from "next/link";
export default function Missing() {
  return (
    <>
      <h1>404 · Page missing</h1>
      <Link href="/course">Back to course</Link>
    </>
  );
}
