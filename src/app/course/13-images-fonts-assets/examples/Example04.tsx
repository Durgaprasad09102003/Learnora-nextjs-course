"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("960");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = String((Number(value) * 600) / 960) + " px";
  return (
    <section>
      <label>
        Aspect ratio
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
