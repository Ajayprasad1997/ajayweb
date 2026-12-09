"use client";
import { useMemo, useState } from "react";
import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
const categories = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.category))),
];
export default function ProjectsPage() {
  const [category, setCategory] = useState("All");
  const filtered = useMemo(
    () =>
      category === "All"
        ? projects
        : projects.filter((p) => p.category === category),
    [category],
  );
  return (
    <>
      <section className="bg-[#0c1424] py-20 text-white">
        <div className="container-shell">
          <span className="eyebrow !text-blue-300">PORTFOLIO</span>
          <h1 className="mt-5 text-5xl font-black">
            My recent <span className="gradient-text">projects.</span>
          </h1>
          <p className="mt-5 max-w-2xl leading-8 text-slate-300">
            A selection of websites and digital products. Explore the approach,
            technology and outcomes for each project.
          </p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Selected Work"
            title="Projects & case studies"
          />
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${category === c ? "bg-blue-600 text-white" : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600"}`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
