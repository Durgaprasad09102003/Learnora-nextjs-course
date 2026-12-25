"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("field kit");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = new URLSearchParams(value).get("q") ?? "All";
  return (
    <section>
      <label>
        Read q from a query string with an empty fallback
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
