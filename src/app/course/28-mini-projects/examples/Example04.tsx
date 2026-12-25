"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("12,5");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = value
    .split(",")
    .reduce((a, x) => a + Number(x), 0)
    .toFixed(2);
  return (
    <section>
      <label>
        Expense total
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
