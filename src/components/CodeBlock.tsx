"use client";
import { useState } from "react";
export default function CodeBlock({
  code,
  html,
}: {
  code: string;
  html?: string;
}) {
  const [label, set] = useState("Copy");
  return (
    <div className="code">
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(code);
            set("Copied");
          } catch {
            set("Select text");
          }
          setTimeout(() => set("Copy"), 1800);
        }}
      >
        {label}
      </button>
      <pre>
        {html ? (
          <code dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <code>{code}</code>
        )}
      </pre>
    </div>
  );
}
