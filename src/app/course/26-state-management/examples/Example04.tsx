"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("add,add,remove");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = String(
    value
      .split(",")
      .reduce((n, x) => (x === "add" ? n + 1 : Math.max(0, n - 1)), 0),
  );
  return (
    <section>
      <label>
        Cart reducer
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
