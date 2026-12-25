import Link from "next/link";
export default function Projects() {
  return (
    <>
      <h1>Project studio</h1>
      <Link className="cta" href="/shop">
        Capstone · Field Supply ↗
      </Link>
      <div className="cards">
        {[
          "todo",
          "notes",
          "blog",
          "weather",
          "expenses",
          "links",
          "students",
          "gallery",
          "authentication",
          "contact",
        ].map((name, i) => (
          <Link key={name} className="card" href={"/projects/" + name}>
            <small>LAB {i + 1}</small>
            <h3 className="capitalize">{name} ↗</h3>
          </Link>
        ))}
      </div>
    </>
  );
}
