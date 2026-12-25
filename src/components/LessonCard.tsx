import rows from "@/data/courseData";
import Link from "next/link";
export default function LessonCard({ index }: { index: number }) {
  const r = rows[index];
  return (
    <Link className="card" href={"/course/" + r.slug}>
      <small>
        DAY {r.slug.slice(0, 2)} / {r.module}
      </small>
      <h3>{r.title} ↗</h3>
      <p>{r.analogy}.</p>
    </Link>
  );
}
