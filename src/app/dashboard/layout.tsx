import Link from "next/link";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="course">
      <aside>
        <Link href="/dashboard">Overview</Link>
        <br />
        <Link href="/dashboard/settings">Settings</Link>
        <br />
        <input placeholder="Persistent draft" aria-label="Persistent draft" />
      </aside>
      {children}
    </div>
  );
}
