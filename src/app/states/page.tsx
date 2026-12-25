import { Suspense } from "react";
async function Rows({ mode }: { mode?: string }) {
  await new Promise((resolve) => setTimeout(resolve, 1200));
  if (mode === "error") throw Error("Demonstration error");
  return <p>{mode === "empty" ? "No students" : "Ada · Lin"}</p>;
}
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string }>;
}) {
  return (
    <>
      <h1>Roster</h1>
      <Suspense
        fallback={<div className="card animate-pulse">Fetching students…</div>}
      >
        <Rows mode={(await searchParams).mode} />
      </Suspense>
    </>
  );
}
