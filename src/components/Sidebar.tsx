"use client";
import Link from "next/link";
import { useContext, useState } from "react";
import { usePathname } from "next/navigation";
import rows from "@/data/courseData";
import { Preferences } from "./ThemeProvider";
import ProgressBar from "./ProgressBar";
export default function Sidebar() {
  const [q, set] = useState(""),
    path = usePathname(),
    { done } = useContext(Preferences);
  return (
    <details className="sidebar" open>
      <summary>Course outline</summary>
      <ProgressBar />
      <input
        placeholder="Search lessons"
        aria-label="Search lessons"
        value={q}
        onChange={(e) => set(e.target.value)}
      />
      {rows.map((r, i) =>
        r.slug.includes(q.toLowerCase()) ||
        r.title.toLowerCase().includes(q.toLowerCase()) ? (
          <div key={i}>
            {rows[i - 1]?.module !== r.module && <small>{r.module}</small>}
            <Link
              className={path.endsWith(r.slug) ? "active" : ""}
              href={"/course/" + r.slug}
            >
              {done.includes(i) ? "✓" : r.slug.slice(0, 2)} · {r.title}
            </Link>
          </div>
        ) : null,
      )}
    </details>
  );
}
