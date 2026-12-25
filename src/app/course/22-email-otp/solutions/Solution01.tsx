"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("601");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = String(Math.max(0, 600 - Number(value)));
  return (
    <section>
      <label>
        Show remaining seconds without negative values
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
