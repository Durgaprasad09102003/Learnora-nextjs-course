"use client";
import axios from "axios";
import { useState, useRef } from "react";
export default function Reload() {
  const ref = useRef<AbortController | null>(null),
    [status, set] = useState("");
  async function load() {
    const c = new AbortController();
    ref.current = c;
    set("Loading");
    try {
      const { data } = await axios.get(
        "https://jsonplaceholder.typicode.com/users",
        { signal: c.signal, timeout: 4000 },
      );
      set(Array.isArray(data) ? data.length + " records" : "Invalid data");
    } catch {
      set(c.signal.aborted ? "Cancelled" : "Offline · Ada and Lin");
    }
  }
  return (
    <>
      <button onClick={load}>Check with Axios</button>
      <button onClick={() => ref.current?.abort()}>Cancel</button>
      {status}
    </>
  );
}
