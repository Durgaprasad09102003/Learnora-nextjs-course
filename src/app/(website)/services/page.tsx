import Link from "next/link";
export default function Page() {
  return (
    <>
      <h1>Services</h1>
      <p>Explore practical workshops and code labs.</p>
      <Link className="cta" href="/projects">
        Explore →
      </Link>
      <div className="grid md:grid-cols-3 gap-4">
        {["Read the source", "Run the lab", "Test your understanding"].map(
          (x) => (
            <div key={x} className="card">
              {x}
            </div>
          ),
        )}
      </div>
    </>
  );
}
