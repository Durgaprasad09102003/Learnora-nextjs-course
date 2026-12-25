// JSX describes the output returned to the parent.
export default function Example01() {
  return <p>{process.env.DEMO_MODE === "false" ? "MongoDB" : "Demo"}</p>;
}
