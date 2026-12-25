"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("open");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = ["open", "closed", "pending"].includes(value)
    ? "Valid"
    : "Unknown";
  return (
    <section>
      <label>
        Allow pending as a third status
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
