import Sidebar from "@/components/Sidebar";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="course">
      <Sidebar />
      <section className="min-w-0 flex-1">{children}</section>
    </div>
  );
}
