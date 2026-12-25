"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("add,add,remove");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = Array.from(new Set(value.split(","))).join(", ");
  return (
    <section>
      <label>
        List unique item ids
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
