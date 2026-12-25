"use client";
import { useState } from "react";
// Keep interactive state inside the browser boundary.
export default function Example03() {
  const [value, setValue] = useState("");
  return (
    <div>
      <input
        aria-label="Filter"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      {["Hat", "Pen"]
        .filter((x) => x.toLowerCase().includes(value.toLowerCase()))
        .join(", ")}
    </div>
  );
}
