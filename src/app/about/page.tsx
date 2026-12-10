import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Download } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Image from "next/image";
export const metadata: Metadata = { title: "About Me" };
const facts = [
  ["Full Name", "Ajay Kumar Prasad"],
  ["Date of Birth", "05 October 1997"],
  ["Nationality", "Indian"],
  ["Languages", "English, Hindi, Bengali"],
  ["Interests", "Music, Reading, Travelling"],
  ["Profession", "Website Designer & Developer"],
];
export default function AboutPage() {
  return (
    <>
      <section className="bg-[#0c1424] py-20 text-white">
        <div className="container-shell">
          <span className="eyebrow !text-blue-300">A LITTLE ABOUT ME</span>
          <h1 className="mt-5 text-5xl font-black">
            Building for the{" "}
            <span className="gradient-text">digital world.</span>
          </h1>
          <p className="mt-5 max-w-2xl leading-8 text-slate-300">
            A passionate Website Designer & Developer with 8+ years of
            experience creating responsive, user-friendly and high-performance
            websites.
          </p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div className="flex min-h-[380px] items-center justify-center rounded-[30px] bg-gradient-to-br from-blue-100 via-indigo-100 to-violet-100">
            <div className="text-center">
              <div className="mx-auto flex h-36 w-36 items-center justify-center border border-white/20 bg-white/10 text-5xl font-black text-white shadow-xl">
                     <Image
                        src="/images/ajay_pic.png"
                        alt="Ajay Kumar Prasad"
                        width={141}
                        height={112}
                        priority
                    />
                  </div>
              <p className="mt-5 font-bold text-slate-700">
                Ajay Kr. Prasad
              </p>
              
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Who I Am"
              title="I create digital experiences that make a difference."
            />
            <p className="leading-8 text-slate-600">
              I am Ajay Kumar Prasad, a passionate Website Designer & Developer
              with 8+ years of experience in creating responsive, user-friendly,
              and high-performance websites. I specialize in HTML, CSS,
              Bootstrap, JavaScript, PHP, AJAX, SQL, AI Automation, API
              integration and WordPress. My focus is on delivering modern web
              solutions that help businesses grow their online presence and
              achieve their goals.
            </p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {[
                "Responsive website development",
                "Custom PHP applications",
                "WordPress & eCommerce",
                "API integration & automation",
              ].map((x) => (
                <div
                  key={x}
                  className="flex items-center gap-2 text-sm font-semibold text-slate-700"
                >
                  <CheckCircle2 size={18} className="text-blue-600" />
                  {x}
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/resume/Ajay_Kumar_Prasad_Resume.pdf"
                download
                className="btn-primary"
              >
                Download CV <Download size={16} />
              </a>
              <Link href="/contact" className="btn-secondary">
                Work with me <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white section-pad">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Personal Details"
            title="A little more about me"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {facts.map(([k, v]) => (
              <div key={k} className="soft-card p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  {k}
                </p>
                <p className="mt-3 font-bold text-slate-800">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
