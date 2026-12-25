"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("sample text");
  // Recompute from the input on every render. No second state or effect is needed.
  const result =
    new TextEncoder().encode(value).length > 72 ? "Too long" : "Within limit";
  return (
    <section>
      <label>
        Flag a sample over the bcrypt byte limit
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
