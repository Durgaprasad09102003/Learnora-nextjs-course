"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("800");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = Number(value) >= 1024 ? "Two columns" : "One column";
  return (
    <section>
      <label>
        Move the breakpoint to 1024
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
