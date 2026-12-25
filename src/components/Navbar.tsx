"use client";
import Link from "next/link";
import { Layers, Menu, Moon, Sun } from "lucide-react";
import { useContext, useState } from "react";
import { usePathname } from "next/navigation";
import { Preferences } from "./ThemeProvider";
export default function Navbar() {
  const path = usePathname(),
    { dark, toggle } = useContext(Preferences),
    [open, set] = useState(false);
  return (
    <header className="top">
      <div className="wrap">
        <Link href="/" className="brand">
          <Layers /> Learnora
        </Link>
        <nav className={open ? "show" : ""}>
          {["Course", "Projects", "Commands", "Resources", "Login"].map((x) => (
            <Link
              key={x}
              onClick={() => set(false)}
              className={path.startsWith("/" + x.toLowerCase()) ? "active" : ""}
              href={"/" + x.toLowerCase()}
            >
              {x}
            </Link>
          ))}
        </nav>
        <button aria-label="Toggle theme" onClick={() => toggle(-1)}>
          {dark ? <Sun /> : <Moon />}
        </button>
        <button
          className="mobile"
          aria-label="Navigation"
          onClick={() => set(!open)}
        >
          <Menu />
        </button>
      </div>
    </header>
  );
}
