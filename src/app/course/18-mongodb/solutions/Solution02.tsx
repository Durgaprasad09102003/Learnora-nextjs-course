"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("Ada");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = /^[a-f0-9]{24}$/i.test(value) ? "Valid shape" : "Invalid";
  return (
    <section>
      <label>
        Validate the hexadecimal shape of an ObjectId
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
