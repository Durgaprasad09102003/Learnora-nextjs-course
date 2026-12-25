"use client";
export default function Failure({ reset }: { reset: () => void }) {
  return (
    <html>
      <body>
        <h1>Could not load this page</h1>
        <button onClick={() => reset()}>Retry</button>
        <a href="/states">Clear filters</a>
      </body>
    </html>
  );
}
