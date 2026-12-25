"use client";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { student } from "@/lib/validation";
import type { Student } from "@/types/records";
import { createStudent } from "@/actions/student";
export default function Students() {
  const [rows, set] = useState<Student[]>([]),
    [id, edit] = useState(""),
    [q, search] = useState(""),
    [grade, filter] = useState(""),
    [desc, sort] = useState(false),
    [page, go] = useState(0),
    [message, tell] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(student) });
  async function load() {
    try {
      const r = await fetch("/api/students");
      if (!r.ok) throw Error();
      set(await r.json());
    } catch {
      tell("Cannot load roster. Check login or server.");
    }
  }
  useEffect(() => {
    queueMicrotask(() => void load());
  }, []);
  async function save(method: string, key: string, body?: unknown) {
    try {
      const response = await fetch("/api/students" + (key ? "/" + key : ""), {
        method,
        body: JSON.stringify(body),
      });
      if (!response.ok) {
        tell((await response.json()).message);
        return;
      }
      tell("Saved");
      reset({ name: "", grade: 1 });
      edit("");
      await load();
    } catch {
      tell("Network failure");
    }
  }
  const visible = rows
    .filter(
      (s) =>
        s.name.toLowerCase().includes(q.toLowerCase()) &&
        (!grade || String(s.grade) === grade),
    )
    .sort((a, b) => a.name.localeCompare(b.name) * (desc ? -1 : 1));
  const p = Math.max(0, Math.min(page, Math.ceil(visible.length / 5) - 1));
  return (
    <>
      <h1>Student register</h1>
      <form
        onSubmit={handleSubmit((data) => save(id ? "PUT" : "POST", id, data))}
      >
        <input
          placeholder="Student name"
          aria-label="Student name"
          {...register("name")}
        />
        <input
          type="number"
          placeholder="Grade"
          aria-label="Grade"
          {...register("grade")}
        />
        <button type="submit">{id ? "Update" : "Create"}</button>
        {!id && (
          <button
            type="button"
            onClick={handleSubmit(async (data) => {
              tell(await createStudent(data));
              await load();
            })}
          >
            Create via action
          </button>
        )}
        {(errors.name || errors.grade) &&
          "Use a name of 2+ characters and grade 1–12"}
      </form>
      <p role="status">{message}</p>
      <input
        aria-label="Search students"
        placeholder="Search students"
        onChange={(e) => search(e.target.value)}
      />
      <input
        placeholder="Filter grade"
        aria-label="Filter grade"
        type="number"
        onChange={(e) => filter(e.target.value)}
      />
      <button onClick={() => sort(!desc)}>Name {desc ? "↓" : "↑"}</button>
      {visible.slice(p * 5, p * 5 + 5).map((s) => (
        <details key={s.id}>
          <summary>
            {s.name} · Grade {s.grade}
          </summary>
          {s.id}
          <button
            onClick={() => {
              edit(s.id);
              reset(s);
            }}
          >
            Edit
          </button>
          <button
            onClick={() => confirm("Delete student?") && save("DELETE", s.id)}
          >
            Delete
          </button>
        </details>
      ))}
      <button disabled={!p} onClick={() => go(p - 1)}>
        Previous
      </button>
      {p + 1}
      <button
        disabled={(p + 1) * 5 >= visible.length}
        onClick={() => go(p + 1)}
      >
        Next
      </button>
    </>
  );
}
