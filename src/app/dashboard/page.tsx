import { Suspense } from "react";
import Navigate from "@/components/Navigate";
export default function Page() {
  return (
    <>
      <h2>dashboard</h2>
      <Suspense>
        <Navigate />
      </Suspense>
    </>
  );
}
