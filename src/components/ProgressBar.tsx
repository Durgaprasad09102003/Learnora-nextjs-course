"use client";
import { useContext } from "react";
import { Preferences } from "./ThemeProvider";
export default function ProgressBar() {
  const { done } = useContext(Preferences);
  return (
    <div>
      <b>{Math.round((done.length / 30) * 100)}% complete</b> · {done.length}/30
      <progress value={done.length} max="30" />
    </div>
  );
}
