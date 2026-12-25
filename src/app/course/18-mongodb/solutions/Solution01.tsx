"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("Ada");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = JSON.stringify({ name: value, price: 500 });
  return (
    <section>
      <label>
        Build a product document with a price in cents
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
