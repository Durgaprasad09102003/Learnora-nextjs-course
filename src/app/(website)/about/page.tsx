import Link from "next/link";
export default function Page() {
  return (
    <>
      <h1>About Learnora</h1>
      <p>Follow thirty lessons from routing to release.</p>
      <Link className="cta" href="/course">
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
