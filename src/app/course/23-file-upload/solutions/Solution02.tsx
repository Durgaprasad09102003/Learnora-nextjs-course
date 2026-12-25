"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("524288");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = ["image/png", "image/jpeg"].includes(value)
    ? "Candidate"
    : "Reject";
  return (
    <section>
      <label>
        Accept only PNG and JPEG MIME labels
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
