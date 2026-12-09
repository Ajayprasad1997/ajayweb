import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { projects } from "@/data/projects";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p?.name ?? "Project" };
}
export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <section className="section-pad">
      <div className="container-shell">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-bold text-blue-600"
        >
          <ArrowLeft size={16} /> Back to projects
        </Link>
        <div
          className={`mt-8 aspect-[16/8] flex min-h-[300px] items-center justify-center rounded-[32px] bg-gradient-to-br p-8`}
           style={{
          backgroundImage: `url(${p.image})`,
          backgroundPosition: "center",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
        }}
        >
          
        </div>
        <div className="mx-auto mt-12 max-w-3xl">
          <span className="eyebrow">{p.category}</span>
          <h2 className="mt-4 text-3xl font-black">Project overview</h2>
          <p className="mt-5 leading-8 text-slate-600">{p.description}</p>
          <h3 className="mt-9 text-lg font-bold">Technology stack</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {p.stack.map((t) => (
              <span
                key={t}
                className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            {p.url !== "#" && (
              <a
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                Visit project <ExternalLink size={16} />
              </a>
            )}
            <Link href="/contact" className="btn-secondary">
              Discuss a similar project
            </Link>
          </div>
          {/* <p className="mt-8 rounded-2xl bg-amber-50 p-5 text-sm leading-6 text-amber-800">
            Portfolio content note: verify the project description,
            ownership/role, screenshots and live URL before publishing this case
            study.
          </p> */}
        </div>
      </div>
    </section>
  );
}
