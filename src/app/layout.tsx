import "./globals.css";
import "highlight.js/styles/github-dark.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThemeProvider from "@/components/ThemeProvider";
export const metadata = {
  title: {
    default: "Learnora — Next.js Masterclass",
    template: "%s | Learnora",
  },
  description: "Build full-stack applications over 30 practical lessons.",
};
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
