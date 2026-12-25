"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("main");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = value.startsWith("feature/") ? "Feature" : "Other";
  return (
    <section>
      <label>
        Recognize a feature branch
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
