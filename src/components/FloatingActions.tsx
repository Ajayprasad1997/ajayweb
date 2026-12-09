"use client";
import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import Link from "next/link";
import { site } from "@/data/site";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 350);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return <>
    <div className="desktop-float-actions">
      <a className="floating-whatsapp" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp"><MessageCircle size={23}/></a>
      {showTop && <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" title="Back to top"><ArrowUp size={21}/></button>}
    </div>
    <div className="mobile-bottom-cta">
      <Link href="/contact" className="mobile-talk">Let's Talk <span>↗</span></Link>
      <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="mobile-whatsapp"><MessageCircle size={19}/> WhatsApp</a>
    </div>
  </>;
}
