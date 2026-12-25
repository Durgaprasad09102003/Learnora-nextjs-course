import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import userEvent from "@testing-library/user-event";
import Quiz from "../src/components/Quiz";
import quiz from "../src/app/course/01-introduction/quiz";
import { student, password } from "../src/lib/validation";
import { makeRedux, add } from "../src/store/basket";
it("rejects invalid input", () => {
  expect(student.safeParse({ name: "A", grade: 22 }).success).toBe(false);
  expect(password.safeParse("x").success).toBe(false);
});
it("isolates cart instances", () => {
  const a = makeRedux();
  a.dispatch(add());
  expect(a.getState()).toBe(1);
  expect(makeRedux().getState()).toBe(0);
});
it("scores correct answers", async () => {
  render(<Quiz quiz={quiz} />);
  await userEvent.click(screen.getAllByText(quiz[0].term)[0]);
  expect(screen.getByText(/1\/5/)).toBeInTheDocument();
});
