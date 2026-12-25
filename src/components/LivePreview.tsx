"use client";
import { useState } from "react";
export default function LivePreview({
  children,
}: {
  children: React.ReactNode;
}) {
  const [key, set] = useState(0);
  return (
    <section className="card">
      <small>LIVE OUTPUT</small>
      <button className="float-right" onClick={() => set(key + 1)}>
        Reset
      </button>
      <div className="py-5" key={key}>
        {children}
      </div>
    </section>
  );
}
