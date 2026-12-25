"use client";
import { useState, type ChangeEvent } from "react";
interface Student {
  name: string;
  nickname?: string;
}
type ApiResult<T> = { data: T };
function first<T>(items: T[]): T | undefined {
  return items[0];
}
export default function Editor({ initial = "Ada" }: { initial?: string }) {
  const [name, setName] = useState<string>(initial);
  function edit(event: ChangeEvent<HTMLInputElement>) {
    setName(event.target.value);
  }
  const response: ApiResult<Student[]> = { data: [{ name }] };
  return (
    <label>
      Student <input onChange={edit} value={name} />
      {first(response.data)?.nickname ?? name}
    </label>
  );
}
