"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("1");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = /^[123]$/.test(value) ? "Valid" : "Missing";
  return (
    <section>
      <label>
        Check whether a product identifier is a single digit from 1 to 3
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
