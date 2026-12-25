"use client";
import { useState } from "react";
// Keep interactive state inside the browser boundary.
export default function Example02() {
  const [value, setValue] = useState("");
  return (
    <input
      aria-label="Name"
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}
