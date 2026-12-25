"use client";
import commands from "@/data/commands.json";
import CodeBlock from "@/components/CodeBlock";
import { useState } from "react";
export default function Commands() {
  const [q, set] = useState("");
  return (
    <>
      <h1>Command reference</h1>
      <input
        placeholder="Search commands"
        aria-label="Search commands"
        onChange={(e) => set(e.target.value.toLowerCase())}
      />
      {commands
        .filter((x) => (x.cmd + " " + x.why).toLowerCase().includes(q))
        .map((x) => (
          <article className="card" key={x.cmd}>
            <CodeBlock code={x.cmd} />
            <p>
              Use to {x.why}. Affects {x.files}. Expect {x.result}.
            </p>
            {x.fix}
          </article>
        ))}
    </>
  );
}
