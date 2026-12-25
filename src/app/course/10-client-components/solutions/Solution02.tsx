"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("pe");
  // Recompute from the input on every render. No second state or effect is needed.
  const result =
    ["Pen", "Pencil", "Bag"]
      .filter((x) => x.toLowerCase().includes(value.toLowerCase()))
      .join(", ") || "No matches";
  return (
    <section>
      <label>
        Show an empty-state message when nothing matches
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
