"use client";
import { useState, useEffect } from "react";
type Entry = { title: string; text: string; done: boolean; id: string };
export default function Notebook({ kind }: { kind: string }) {
  const [rows, set] = useState<Entry[]>([]),
    [message, tell] = useState("");
  useEffect(() => {
    try {
      const items = JSON.parse(localStorage.getItem(kind) || "[]");
      queueMicrotask(() => set(items));
    } catch {}
  }, [kind]);
  function save(next: Entry[]) {
    localStorage.setItem(kind, JSON.stringify(next));
    set(next);
  }
  return (
    <>
      <h1 className="capitalize">{kind}</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.currentTarget,
            data = new FormData(form),
            title = String(data.get("title")).trim(),
            text = String(data.get("text") || "");
          if (!title) return;
          if (kind === "links" && !/^https?:\/\//i.test(text)) {
            tell("Use an HTTP or HTTPS URL");
            return;
          }
          save([
            ...rows,
            { title, text, id: crypto.randomUUID().slice(0, 8), done: false },
          ]);
          tell("");
          form.reset();
        }}
      >
        <input aria-label="Title" name="title" required placeholder="Title" />
        {kind === "notes" && (
          <textarea required placeholder="Note" aria-label="Note" name="text" />
        )}
        {kind === "expenses" && (
          <input
            required
            placeholder="Amount"
            aria-label="Amount"
            name="text"
            type="number"
            min="0.01"
            step="0.01"
          />
        )}
        {kind === "links" && (
          <input
            name="text"
            type="url"
            aria-label="Destination"
            placeholder="https://"
            required
          />
        )}
        <button type="submit">Add</button>
      </form>
      {message}
      {kind === "expenses" && (
        <h2>Total {rows.reduce((a, b) => a + Number(b.text), 0).toFixed(2)}</h2>
      )}
      {rows.map((x) => (
        <article key={x.id} className="card">
          <h3 className={x.done ? "line-through" : ""}>{x.title}</h3>
          {kind === "links" ? (
            <a href={"/s/" + x.id}>/s/{x.id}</a>
          ) : (
            <p>{x.text}</p>
          )}
          {kind === "todo" && (
            <button
              onClick={() =>
                save(rows.map((y) => (y === x ? { ...y, done: !y.done } : y)))
              }
            >
              {x.done ? "Reopen" : "Complete"}
            </button>
          )}
          <button onClick={() => save(rows.filter((y) => y !== x))}>
            Delete
          </button>
        </article>
      ))}
      <p>Saved in this browser only. Short links work on this device.</p>
    </>
  );
}
