"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("3");
  // Recompute from the input on every render. No second state or effect is needed.
  const result =
    Number.isInteger(Number(value)) &&
    Number(value) >= 1 &&
    Number(value) <= 100
      ? "Valid"
      : "Invalid";
  return (
    <section>
      <label>
        Accept only integer quantities from 1 to 100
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
