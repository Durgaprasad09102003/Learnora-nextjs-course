"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("First Post");
  // Recompute from the input on every render. No second state or effect is needed.
  const result =
    "/projects/blog/" +
    encodeURIComponent(value.trim().toLowerCase().replace(/\s+/g, "-"));
  return (
    <section>
      <label>
        Canonical path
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
