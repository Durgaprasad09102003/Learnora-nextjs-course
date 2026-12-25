"use client";
import { useState } from "react";
// Keep interactive state inside the browser boundary.
export default function Example01() {
  const [count, setCount] = useState<number>(0);
  return <button onClick={() => setCount(count + 1)}>Basket {count}</button>;
}
