import { readFileSync } from "node:fs";
import rows from "@/data/courseData";
import Markdown from "react-markdown";
import hljs from "highlight.js/lib/core";
import typescript from "highlight.js/lib/languages/typescript";
import CodeBlock from "./CodeBlock";
import LivePreview from "./LivePreview";
import Quiz, { type Question } from "./Quiz";
import LessonNavigation from "./LessonNavigation";
import Link from "next/link";
hljs.registerLanguage("typescript", typescript);
export default function Lesson({
  index,
  quiz,
  demos,
}: {
  index: number;
  quiz: Question[];
  demos: React.ReactNode[];
}) {
  const row = rows[index],
    root = "src/app/course/" + row.slug + "/";
  // Both index and filenames are supplied by checked-in pages only.
  const read = (name: string) => readFileSync(root + name, "utf8");
  return (
    <>
      <Link href="/course">Course</Link> / {row.module} / Day {index + 1}
      <h1>{row.title}</h1>
      <Markdown>{read("Theory.md")}</Markdown>
      <Link className="cta" href={row.url}>
        Open lab ↗
      </Link>
      <h2>Examples & practice</h2>
      {demos.map((demo, i) => {
        const file =
          [
            "examples/Example01",
            "examples/Example02",
            "examples/Example03",
            "examples/Example04",
            "exercises/Exercise01",
            "solutions/Solution01",
            "exercises/Exercise02",
            "solutions/Solution02",
          ][i] + ".tsx";
        const code = read(file);
        return (
          <details key={file} open={i === 0}>
            <summary>
              {
                [
                  "Beginner",
                  "Intermediate",
                  "Advanced",
                  row.practice.name,
                  "Exercise 1",
                  "Solution 1",
                  "Exercise 2",
                  "Solution 2",
                ][i]
              }{" "}
              · {row.title}
            </summary>
            <p>{root + file}</p>
            <p>
              <b>{i < 4 ? "Expected result" : "Challenge"}</b> ·{" "}
              {row.practice.expected[i]}
            </p>
            <CodeBlock
              code={code}
              html={hljs.highlight(code, { language: "typescript" }).value}
            />
            <p>{read("Commands.md")}</p>
            <ol>
              {code.split("\n").map((line, k) => {
                const s = line.trim();
                const note = s.startsWith('"use client"')
                  ? "Enable state and browser events here."
                  : s.startsWith("import")
                    ? "Load the named dependency for this file."
                    : s.includes("export default")
                      ? "Expose this component for the lesson page."
                      : s.includes("useState")
                        ? "Store a value and its updater across renders."
                        : s.includes("href=")
                          ? "Choose the navigation target. Try changing its path."
                          : s.includes("onClick")
                            ? "Run the callback when activated."
                            : s.includes("const result")
                              ? "Derive the output from the current field value."
                              : s.includes("onChange")
                                ? "Copy the new input value into state and request another render."
                                : s.includes("return")
                                  ? "Return the following UI to React."
                                  : s.includes(".map(")
                                    ? "Transform each entry into a child element."
                                    : s.includes("await ")
                                      ? "Wait for the result before continuing."
                                      : "";
                return note ? (
                  <li key={k}>
                    Line {k + 1} · {note}
                  </li>
                ) : null;
              })}
            </ol>
            <LivePreview>{demo}</LivePreview>
            <p>
              <b>Watch for</b> · {row.practice.issue}
            </p>
            <p>
              Practice · Change the displayed label and reload. If the output
              stays unchanged, check the path above and save the file.
            </p>
          </details>
        );
      })}
      <details>
        <summary>Read the lab implementation</summary>
        <p>{row.practice.source}</p>
        <CodeBlock
          code={readFileSync(row.practice.source, "utf8")}
          html={
            hljs.highlight(readFileSync(row.practice.source, "utf8"), {
              language: "typescript",
            }).value
          }
        />
      </details>
      <h2>Assignment</h2>
      <Markdown>{read("Assignment.md")}</Markdown>
      <details>
        <summary>Interview practice</summary>
        <Markdown>{read("InterviewQuestions.md")}</Markdown>
      </details>
      <Quiz quiz={quiz} />
      <LessonNavigation index={index} />
    </>
  );
}
