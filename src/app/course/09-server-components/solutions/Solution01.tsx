"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("Lens,private-cost");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = JSON.stringify({ name: value.split(",")[0].trim() });
  return (
    <section>
      <label>
        Trim the public name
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
