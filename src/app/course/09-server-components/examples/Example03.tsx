// JSX describes the output returned to the parent.
export default async function Example03() {
  return (
    <ul>
      {(await Promise.all(["A", "B"].map(async (id) => "Item " + id))).map(
        (x) => (
          <li key={x}>{x}</li>
        ),
      )}
    </ul>
  );
}
