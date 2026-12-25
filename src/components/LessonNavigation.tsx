"use client";
import Link from "next/link";
import { useContext } from "react";
import rows from "@/data/courseData";
import { Preferences } from "./ThemeProvider";
export default function LessonNavigation({ index }: { index: number }) {
  const { done, toggle } = useContext(Preferences);
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      {index > 0 && (
        <Link href={"/course/" + rows[index - 1].slug}>← Previous</Link>
      )}
      <button onClick={() => toggle(index)}>
        {done.includes(index) ? "✓ Completed" : "Mark as completed"}
      </button>
      {index < 29 && (
        <Link href={"/course/" + rows[index + 1].slug}>Next lesson →</Link>
      )}
    </div>
  );
}
