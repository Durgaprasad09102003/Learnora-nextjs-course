// JSX describes the output returned to the parent.
export default function Example03() {
  return <p>Database {process.env.MONGODB_URI ? "configured" : "demo"}</p>;
}
