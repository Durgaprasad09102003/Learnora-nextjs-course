"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("3");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = (Number(value) * 15).toFixed(2);
  return (
    <section>
      <label>
        Show a two-decimal dollar amount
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
