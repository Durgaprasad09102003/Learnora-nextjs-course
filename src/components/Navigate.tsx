"use client";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
export default function Navigate() {
  const path = usePathname(),
    router = useRouter(),
    params = useSearchParams();
  return (
    <>
      <p>
        {path} · {params.get("tab")}
      </p>
      <button onClick={() => router.push(path + "?tab=recent")}>Recent</button>
      <button onClick={() => router.replace(path)}>Clear</button>
      <button onClick={() => router.back()}>Back</button>
    </>
  );
}
