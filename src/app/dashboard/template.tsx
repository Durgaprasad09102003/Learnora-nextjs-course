export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <input aria-label="Transient draft" placeholder="Resets on navigation" />
      {children}
    </div>
  );
}
