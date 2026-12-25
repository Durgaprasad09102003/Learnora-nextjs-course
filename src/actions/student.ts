"use server";
import { students } from "@/services/students";
export async function createStudent(input: unknown) {
  const response = await students(
    new Request("http://localhost/api/students", {
      method: "POST",
      body: JSON.stringify(input),
    }),
  );
  return response.ok ? "Created" : "Could not save";
}
