"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("open");
  // Recompute from the input on every render. No second state or effect is needed.
  const result =
    Number.isInteger(Number(value)) && value.trim()
      ? String(Number(value))
      : "Invalid";
  return (
    <section>
      <label>
        Narrow a numeric string to an integer or return Invalid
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
