import Link from "next/link";
import { ArrowRight, Terminal, BookOpen, Boxes } from "lucide-react";
import LessonCard from "@/components/LessonCard";
import ProgressBar from "@/components/ProgressBar";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <small>● &nbsp; FULL-STACK DEVELOPMENT &nbsp; / &nbsp; 30 DAYS</small>
          <h1>
            Next.js
            <br />
            Masterclass<span>.</span>
          </h1>
          <p>
            Start with a single page. Build your way to a full-stack store with
            TypeScript, React and MongoDB.
          </p>
          <div className="flex gap-3 flex-wrap">
            <Link className="cta" href="/course/01-introduction">
              Start learning <ArrowRight />
            </Link>
            <Link className="secondary" href="/course">
              View syllabus
            </Link>
          </div>
        </div>
        <div className="terminal">
          <small>● ● ● &nbsp; &nbsp; &nbsp; src/app/page.tsx</small>
          <pre>
            <i>export default</i> function <em>Home</em>() {"{"}
            {"\n"} <i>return</i> ({"\n"} &lt;<em>h1</em>&gt;Hello Next.js!&lt;/
            <em>h1</em>&gt;{"\n"} ){"\n"}
            {"}"}
          </pre>
          <div>
            <Terminal /> localhost:3000 <b>✓ Ready</b>
          </div>
        </div>
      </section>
      <div className="stats">
        <span>
          <BookOpen />
          30 lessons
        </span>
        <span>
          <Boxes />
          10 mini projects
        </span>
        <span>
          <Terminal />1 capstone
        </span>
        <ProgressBar />
      </div>
      <h2>Explore the curriculum</h2>
      <div className="cards">
        {[0, 8, 15, 23, 27, 28].map((i) => (
          <LessonCard key={i} index={i} />
        ))}
      </div>
    </>
  );
}
