import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";
export default function ProjectCard({ project }: { project: Project }) {
  return (  
    
    <article className="soft-card group overflow-hidden">
      <div
        className="relative flex aspect-[16/8] items-center justify-center overflow-hidden bg-gradient-to-br p-8"
        style={{
          backgroundImage: `url(${project.image})`,
          backgroundPosition: "center",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 opacity-20 grid-dots" />
       
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900">{project.name}</h3>
        <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-500">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((t) => (
            <span
              key={t}
              className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-blue-600"
          >
            Project details <ArrowUpRight size={16} />
          </Link>
          {project.url !== "#" && (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Visit ${project.name}`}
              className="rounded-full border border-slate-200 p-2 text-slate-600 hover:text-blue-600"
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
