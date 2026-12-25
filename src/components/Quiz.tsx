"use client";
import { useState } from "react";
export type Question = {
  term: string;
  question: string;
  options: string[];
  answer: string;
};
export default function Quiz({ quiz }: { quiz: Question[] }) {
  const [answers, set] = useState<Record<number, string>>({});
  return (
    <section>
      <h2>
        Quick quiz · {quiz.filter((x, i) => answers[i] === x.term).length}/5
      </h2>
      {quiz.map((q, i) => (
        <div key={i} className="card">
          <b>
            {i + 1}. {q.question}
          </b>
          <div>
            {q.options.map((o) => (
              <button
                key={o}
                aria-pressed={answers[i] === o}
                onClick={() => set({ ...answers, [i]: o })}
              >
                {o}
              </button>
            ))}
          </div>
          {answers[i] && (
            <p role="status">
              {answers[i] === q.term ? "Correct!" : "Review this one."} {q.term}{" "}
              {q.answer}.
            </p>
          )}
        </div>
      ))}
    </section>
  );
}
