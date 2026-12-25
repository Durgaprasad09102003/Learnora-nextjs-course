// JSX describes the output returned to the parent.
export default function Example03() {
  return (
    <section>
      {["Header", "Content", "Footer"].map((x) => (
        <div key={x}>{x}</div>
      ))}
    </section>
  );
}
