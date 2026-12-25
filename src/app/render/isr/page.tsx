export const revalidate = 60;
export default function Page() {
  return <div className="card">render/isr · {new Date().toISOString()}</div>;
}
