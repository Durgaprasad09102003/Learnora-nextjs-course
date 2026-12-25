"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("Ada");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = value.trim().length > 60 ? "Too long" : "OK";
  return (
    <section>
      <label>
        Reject more than 60 characters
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
