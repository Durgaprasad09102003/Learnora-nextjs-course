"use client";
import { useParams } from "next/navigation";
import { useEffect } from "react";
export default function Short() {
  const { id } = useParams();
  useEffect(() => {
    const row = JSON.parse(localStorage.getItem("links") || "[]").find(
      (x: { id: string }) => x.id === id,
    );
    if (row && /^https?:\/\//i.test(row.text)) location.replace(row.text);
  }, [id]);
  return <p>Checking links saved on this device…</p>;
}
