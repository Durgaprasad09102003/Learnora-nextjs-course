import Link from "next/link";
export default function Page() {
  return (
    <>
      <h1>Contact us</h1>
      <p>Send your instructor a message.</p>
      <Link className="cta" href="/projects/contact">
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
