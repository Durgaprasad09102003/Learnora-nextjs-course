"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("user");
  // Recompute from the input on every render. No second state or effect is needed.
  const result =
    value === "admin" ? "Allowed" : value === "user" ? "403" : "401";
  return (
    <section>
      <label>
        Access decision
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
