// JSX describes the output returned to the parent.
export default async function Example01() {
  return <p>{await Promise.resolve("Ready")}</p>;
}
