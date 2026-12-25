"use client";
import { useState } from "react";
// The initial value is identical during prerendering and hydration.
export default function Practice() {
  const [value, setValue] = useState("app/(site)/about/page.tsx");
  // Recompute from the input on every render. No second state or effect is needed.
  const result =
    "/" +
    value
      .split("/")
      .filter((x) => x !== "app" && !x.startsWith("(") && x !== "page.tsx")
      .join("/");
  return (
    <section>
      <label>
        Route mapping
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
