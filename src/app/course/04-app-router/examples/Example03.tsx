import Link from "next/link";
// Use a real route so reload and browser history still work.
export default function Example03() {
  return (
    <nav>
      {["about", "services", "products"].map((p) => (
        <Link href={"/" + p} key={p}>
          {p}{" "}
        </Link>
      ))}
    </nav>
  );
}
