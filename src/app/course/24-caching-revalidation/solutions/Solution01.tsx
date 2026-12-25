"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("75");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = String(Math.max(0, 60 - Number(value)));
  return (
    <section>
      <label>
        Compute remaining lifetime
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
