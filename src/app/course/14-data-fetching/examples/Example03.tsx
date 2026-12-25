// JSX describes the output returned to the parent.
export default async function Example03() {
  return (
    <p>
      {
        (await fetch("data:application/json,%5B1,2%5D").then((r) => r.json()))
          .length
      }{" "}
      rows
    </p>
  );
}
