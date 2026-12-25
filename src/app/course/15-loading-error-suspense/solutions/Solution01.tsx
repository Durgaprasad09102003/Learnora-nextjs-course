"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("Ada,Lin");
  // Recompute from the input on every render. No second state or effect is needed.
  const result =
    value
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean)
      .join(" · ") || "No students";
  return (
    <section>
      <label>
        Ignore whitespace-only rows
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
      </label>
      <p>
        Result · <output>{result}</output>
      </p>
    </section>
  );
}
