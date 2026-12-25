export const dynamic = "force-dynamic";
export default function Page() {
  return <div className="card">render/live · {new Date().toISOString()}</div>;
}
