"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("60");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = String(Number(value) * 1000) + " ms";
  return (
    <section>
      <label>
        Revalidation interval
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
