import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  StarIcon,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import Typewriter from "@/components/Typewriter";
import Image from "next/image";
export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#0c1424] text-white">
        <div className="absolute inset-0 opacity-20 grid-dots" />
        <div className="absolute -right-32 -top-40 h-[520px] w-[520px] rounded-full bg-blue-600/30 blur-[110px]" />
        <div className="absolute -bottom-48 left-1/3 h-[420px] w-[420px] rounded-full bg-violet-600/20 blur-[110px]" />
        <div className="container-shell relative grid min-h-[690px] items-center gap-12 py-20 lg:grid-cols-[1.15fr_.85fr]">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-2 text-xs font-bold text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />{" "}
              Available for freelance projects
            </span>
            <p className="mt-8 text-sm font-bold tracking-[.2em] text-blue-300">
              HELLO, I&apos;M AJAY KUMAR PRASAD
            </p>
            <h1 className="mt-5 max-w-3xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl xl:text-7xl">
              I build digital experiences that move businesses forward
              <span className="gradient-text">.</span>
            </h1>
            <p className="mt-5 min-h-[2rem] text-xl font-bold sm:text-2xl">
              <Typewriter />
            </p>
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300">
              {site.intro}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/projects" className="btn-primary">
                Explore My Work <ArrowUpRight size={17} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white hover:bg-white/10"
              >
                Let&apos;s Work Together <ArrowRight size={17} />
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-7">
              <div>
                <strong className="text-3xl font-black">8+</strong>
                <p className="mt-1 text-xs text-slate-400">Years experience</p>
              </div>
              <div>
                <strong className="text-3xl font-black">12+</strong>
                <p className="mt-1 text-xs text-slate-400">
                  Service capabilities
                </p>
              </div>
              <div>
                <strong className="text-3xl font-black">Full</strong>
                <p className="mt-1 text-xs text-slate-400">Stack solutions</p>
              </div>
            </div>
          </Reveal>
          <Reveal
            delay={0.15}
            className="relative mx-auto w-full max-w-[440px]"
          >
            <div className="absolute -inset-5 rounded-[38px] bg-gradient-to-br from-blue-500/30 to-violet-500/20 blur-2xl" />
            <div className="relative rounded-[32px] border border-white/15 bg-white/[.07] p-5 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-widest text-slate-300">
                  DEVELOPER PROFILE
                </span>
                <Code2 className="text-blue-300" />
              </div>
              <div className="mt-6 flex aspect-[4/4.1] items-center justify-center overflow-hidden rounded-[24px] bg-gradient-to-br from-slate-700 via-slate-800 to-blue-950">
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
                  <p className="mt-6 text-2xl font-black">Ajay Kumar</p>
                  <p className="mt-2 text-sm text-blue-200">
                    Website Designer & Developer
                  </p>
                  
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Next.js", "React", "PHP", "WordPress", "AI Automation"].map(
                  (t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-200"
                    >
                      {t}
                    </span>
                  ),
                )}
              </div>
            </div>
            <div className="absolute -left-8 top-24 hidden rounded-2xl border border-white/10 bg-[#17243a] p-4 shadow-xl sm:block">
              <StarIcon className="text-amber-300" />
              <p className="mt-2 text-xs font-bold">Creative solutions</p>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading
            eyebrow="What I Do"
            title="Digital solutions for growing businesses"
            description="From a professional business website to custom web applications, I help turn ideas into useful digital products."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <div className="soft-card group h-full p-6 transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <s.icon size={23} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {s.text}
                  </p>
                  <Link
                    href="/services"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-600"
                  >
                    Explore service <ArrowUpRight size={16} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/services" className="btn-secondary">
              View all services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-white section-pad">
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Selected Work"
              title="A few projects I have worked on"
              description="A selection of website and application work. Open each project to see its overview and technology stack."
            />
            <Link href="/projects" className="btn-secondary mb-11">
              All projects <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell">
          <div className="overflow-hidden rounded-[32px] bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-800 p-8 text-white sm:p-12">
            <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
              <div>
                <span className="text-xs font-bold tracking-[.2em] text-blue-200">
                  LETS BUILD SOMETHING GREAT
                </span>
                <h2 className="mt-4 max-w-2xl text-3xl font-black sm:text-4xl">
                  Have a project in mind? Lets make it happen.
                </h2>
                <p className="mt-4 max-w-xl leading-7 text-blue-100">
                  Tell me what you are planning. I would be happy to discuss your
                  website or development requirements.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-bold text-blue-700 transition hover:-translate-y-1"
              >
                Start a conversation <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
