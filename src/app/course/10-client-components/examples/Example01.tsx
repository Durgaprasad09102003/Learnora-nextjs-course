"use client";
import { useState } from "react";
// Keep interactive state inside the browser boundary.
export default function Example01() {
  const [count, setCount] = useState<number>(0);
  return (
    <div>
      <button onClick={() => setCount((x) => x - 1)}>Decrease</button> Count{" "}
      {count} <button onClick={() => setCount(0)}>Reset</button>
      <button onClick={() => setCount((x) => x + 1)}>Increase</button>
    </div>
  );
}
