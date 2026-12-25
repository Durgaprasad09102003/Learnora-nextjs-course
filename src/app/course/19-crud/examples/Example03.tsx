// JSX describes the output returned to the parent.
export default function Example03() {
  return <p>{[3, 8, 10].filter((x) => x >= 8).slice(0, 1)}</p>;
}
