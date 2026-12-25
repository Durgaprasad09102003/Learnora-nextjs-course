"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("75");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = Number(value) >= 60 ? "Stale" : "Fresh";
  return (
    <section>
      <label>
        Cache age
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
