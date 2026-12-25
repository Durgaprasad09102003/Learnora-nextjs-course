"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("src/components/Navbar");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = value.replace(/^@\//, "src/");
  return (
    <section>
      <label>
        Reverse an alias back to src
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
