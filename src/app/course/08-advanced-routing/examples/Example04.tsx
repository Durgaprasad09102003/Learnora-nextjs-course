"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("gallery/photo/2");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = value.split("/").at(-1) ?? "";
  return (
    <section>
      <label>
        Photo segments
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
