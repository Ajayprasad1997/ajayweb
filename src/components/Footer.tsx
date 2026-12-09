import Link from "next/link";
import { ArrowUpRight, Heart, Mail, MapPin } from "lucide-react";
import { site } from "@/data/site";
const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];
export default function Footer() {
  return (
    <footer className="bg-[#0c1424] text-white">
      <div className="container-shell grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="text-3xl font-black tracking-tighter">
            AJAY<span className="text-blue-400">.</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
            Website Designer & Developer creating thoughtful digital
            experiences, business websites and custom web solutions.
          </p>
          <div className="mt-6 flex gap-3">
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 px-4 py-2 text-xs text-slate-300 hover:border-blue-400 hover:text-white"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-bold">Quick Links</h3>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-slate-400 hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-bold">Get In Touch</h3>
          <div className="mt-5 space-y-4 text-sm text-slate-400">
            <p className="flex items-center gap-3">
              <Mail size={17} />
              {site.email}
            </p>
            <p className="flex items-center gap-3">
              <MapPin size={17} />
              {site.location}
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-semibold text-blue-300"
            >
              Start a project <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-shell flex flex-col justify-between gap-3 py-5 text-xs text-slate-500 sm:flex-row">
          <span>
            © {new Date().getFullYear()} Ajay Kumar Prasad. All Rights Reserved.
          </span>
          <span className="inline-flex items-center gap-1">
            Designed & Developed with{" "}
            <Heart size={12} className="text-rose-400" /> by Ajay
          </span>
        </div>
      </div>
    </footer>
  );
}
