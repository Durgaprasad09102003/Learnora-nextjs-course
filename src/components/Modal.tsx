"use client";
import { useRouter } from "next/navigation";
import { useRef, useEffect } from "react";
export default function Modal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null),
    router = useRouter();
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog ref={ref} onCancel={() => router.back()}>
      <button onClick={() => router.back()}>Close</button>
      {children}
    </dialog>
  );
}
