"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("Ada,Lin");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = value === "pending" ? "Loading…" : value || "Empty";
  return (
    <section>
      <label>
        Show a loading label for pending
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
