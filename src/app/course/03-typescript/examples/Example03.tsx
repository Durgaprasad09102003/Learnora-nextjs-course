// JSX describes the output returned to the parent.
export default function Example03() {
  return (
    <p>
      {((value: "open" | "closed"): boolean => value === "open")(
        "open",
      ).toString()}
    </p>
  );
}
