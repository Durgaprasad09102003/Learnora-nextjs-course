"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("First Post");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = new URL(
    "/projects/blog/" + encodeURIComponent(value),
    "https://example.org",
  ).href;
  return (
    <section>
      <label>
        Build an absolute URL on a fixed origin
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
