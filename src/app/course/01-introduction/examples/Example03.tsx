// JSX describes the output returned to the parent.
export default function Example03() {
  return (
    <article>
      {["Frontend", "Backend"].map((layer) => (
        <p key={layer}>{layer}</p>
      ))}
    </article>
  );
}
