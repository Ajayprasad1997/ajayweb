"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];
export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl dark:border-slate-700 dark:bg-[#111c2e]/90">
      <div className="container-shell flex h-[76px] items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-black tracking-tighter text-slate-950 dark:text-white"
        >
          AJAY<span className="text-blue-600">.</span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm font-semibold transition ${path === l.href ? "text-blue-600" : "text-slate-600 hover:text-blue-600 dark:text-slate-300"}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/contact"
            className="btn-primary hidden !px-5 !py-3 sm:inline-flex"
          >
            Lets Talk <ArrowUpRight size={16} />
          </Link>
          <button
            aria-label="Toggle navigation"
            onClick={() => setOpen(!open)}
            className="rounded-xl border border-slate-200 p-2 text-slate-700 dark:border-slate-600 dark:text-white lg:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="container-shell grid gap-1 border-t border-slate-100 py-3 dark:border-slate-700 lg:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`rounded-xl px-3 py-3 text-sm font-semibold ${path === l.href ? "bg-blue-50 text-blue-700" : "text-slate-700 dark:text-slate-200"}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
