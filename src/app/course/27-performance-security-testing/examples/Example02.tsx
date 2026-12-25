// JSX describes the output returned to the parent.
export default function Example02() {
  return (
    <p>{["a", "a", "b"].filter((x, i, a) => a.indexOf(x) === i).length}</p>
  );
}
