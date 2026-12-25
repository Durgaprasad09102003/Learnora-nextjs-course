"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("2");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = ["Ada", "Lin", "Kai", "Ira"]
    .slice((Number(value) - 1) * 2, Number(value) * 2)
    .join(", ");
  return (
    <section>
      <label>
        Pagination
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
