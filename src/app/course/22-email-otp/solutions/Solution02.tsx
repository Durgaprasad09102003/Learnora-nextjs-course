"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("601");
  // Recompute from the input on every render. No second state or effect is needed.
  const result = /^\d{8}$/.test(value) ? "Valid shape" : "Invalid";
  return (
    <section>
      <label>
        Check the eight-digit OTP shape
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
