import AccountForm from "@/components/AccountForm";
export default function Page() {
  return (
    <>
      <AccountForm mode="login" />
      <a href="/api/google">Continue with Google (requires setup)</a>
    </>
  );
}
