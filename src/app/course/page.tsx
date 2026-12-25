import rows from "@/data/courseData";
import LessonCard from "@/components/LessonCard";
export default function Course() {
  return (
    <>
      <h1>Course dashboard</h1>
      <div className="cards">
        {rows.map((r, i) => (
          <LessonCard key={r.slug} index={i} />
        ))}
      </div>
    </>
  );
}
