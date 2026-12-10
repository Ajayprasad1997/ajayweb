import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import { experience, skillGroups } from "@/data/skills";
export const metadata: Metadata = { title: "Experience & Skills" };
export default function ExperiencePage() {
  return (
    <>
      <section className="bg-[#0c1424] py-20 text-white">
        <div className="container-shell">
          <span className="eyebrow !text-blue-300">MY TOOLKIT</span>
          <h1 className="mt-5 text-5xl font-black">
            Experience &{" "}
            <span className="gradient-text">technical skills.</span>
          </h1>
          <p className="mt-5 max-w-2xl leading-8 text-slate-300">
            A practical mix of frontend, backend, database and
            content-management technologies used to build digital solutions.
          </p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Experience"
            title="My technical experience"
            description="Experience durations are based on the details provided and can be updated as your career progresses."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {experience.map((e) => (
              <div key={e.name} className="soft-card p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-bold">{e.name}</h3>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                    {e.years}
                  </span>
                </div>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 to-violet-500"
                    style={{
                      width: `${Math.min(100, parseInt(e.years) * 11)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white section-pad">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Technology Stack"
            title="Technologies I work with"
          />
          <div className="grid gap-5 md:grid-cols-2">
            {skillGroups.map((g) => (
              <div key={g.title} className="soft-card p-7">
                <h3 className="text-lg font-bold">{g.title}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((x) => (
                    <span
                      key={x}
                      className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-600"
                    >
                      {x}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
