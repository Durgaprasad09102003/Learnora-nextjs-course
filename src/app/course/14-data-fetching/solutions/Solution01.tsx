"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("204");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = value === "404" ? "Missing" : "Other";
  return (
    <section>
      <label>
        Detect a missing resource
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
