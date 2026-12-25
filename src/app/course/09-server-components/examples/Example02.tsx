// JSX describes the output returned to the parent.
export default async function Example02() {
  return <p>{(await Promise.resolve(["Lens", "Bag"])).join(", ")}</p>;
}
