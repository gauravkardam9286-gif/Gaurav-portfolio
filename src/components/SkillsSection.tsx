import { Code2, FileCode2, Terminal } from "lucide-react";
import {
  HARDWARE_SKILL_GROUPS,
  PROGRAMMING_SKILLS,
  PYTHON_ROADMAP,
} from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-y border-[#b9c8dc]/70 bg-[linear-gradient(120deg,rgba(209,221,236,0.48)_0%,rgba(182,199,222,0.34)_100%)]"
    >
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1e3a8a]">
          02 / Skills &amp; Learning
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          Programming Skills
        </h2>
        <p className="mt-2 max-w-2xl text-sm font-medium leading-relaxed text-slate-800">
          An honest overview of the programming languages I am practicing, my structured Python learning roadmap, and my electronics &amp; embedded foundations.
        </p>

        {/* Coding-style language cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {PROGRAMMING_SKILLS.map((item) => {
            const isPython = item.id === "python";
            return (
              <div
                key={item.id}
                className="eng-card eng-card-hover overflow-hidden rounded-lg"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-900/15 bg-slate-900/[0.08] px-4 py-2 font-mono text-[11px] font-medium text-slate-800">
                  <span className="inline-flex items-center gap-1.5">
                    {isPython ? (
                      <FileCode2 className="h-3.5 w-3.5 text-blue-800" />
                    ) : (
                      <Terminal className="h-3.5 w-3.5 text-[#0c2340]" />
                    )}
                    {item.fileTag}
                  </span>
                  <span
                    className={`rounded border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                      item.statusType === "learning"
                        ? "border-blue-800/30 bg-blue-100/80 text-blue-900"
                        : "border-slate-900/25 bg-slate-300/60 text-slate-900"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded border border-slate-900/20 bg-slate-900/[0.07] text-[#0c2340]">
                      <Code2 className="h-4 w-4" />
                    </span>
                    <h3 className="text-lg font-semibold text-slate-950">
                      {item.language}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-800">
                    {item.summary}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Python Learning Roadmap */}
        <div className="mt-12">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="text-lg font-bold tracking-tight text-slate-950 sm:text-xl">
                Python Learning Roadmap
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-800">
                My active, step-by-step Python learning journey.
              </p>
            </div>
            <span className="font-mono text-xs font-semibold text-[#1e3a8a]">
              status: currently_learning
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {PYTHON_ROADMAP.map((stage) => {
              const isActive = stage.status === "Active";
              return (
                <div
                  key={stage.stage}
                  className={`eng-card flex h-full flex-col rounded-lg p-5 ${
                    isActive ? "border-t-2 border-t-[#1d4ed8]" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-[#0f294a]">
                      {stage.stage}
                    </span>
                    <span
                      className={`rounded border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide ${
                        isActive
                          ? "border-blue-200 bg-blue-50 text-blue-700"
                          : "border-slate-200 bg-slate-50 text-slate-500"
                      }`}
                    >
                      {stage.status}
                    </span>
                  </div>

                  <h4 className="mt-2.5 text-base font-semibold text-slate-900">
                    {stage.title}
                  </h4>

                  <ul className="mt-4 space-y-2 border-t border-slate-200 pt-4 font-mono text-xs text-slate-900">
                    {stage.topics.map((topic, idx) => (
                      <li key={topic} className="flex items-start gap-2.5">
                        <span className="select-none font-medium text-slate-600">
                          {String(idx + 1).padStart(2, "0")}.
                        </span>
                        <span className="font-sans text-[13px] font-medium leading-snug text-slate-900">
                          {topic}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Electronics, Embedded & VLSI areas */}
        <div className="mt-14 border-t border-slate-200/90 pt-10">
          <h3 className="text-lg font-semibold tracking-tight text-slate-900">
            Electronics, Embedded &amp; Core Areas
          </h3>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {HARDWARE_SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="eng-card flex h-full flex-col rounded-lg p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-semibold text-slate-900">
                    {group.title}
                  </h4>
                  {group.isExploring && (
                    <span className="font-mono text-[10px] uppercase tracking-wide text-blue-700">
                      Exploring
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  {group.note}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className={`rounded border px-2.5 py-1 text-xs ${
                        group.isExploring
                          ? "border-slate-900/20 bg-slate-900/[0.06] font-medium text-slate-900"
                          : "border-slate-900/25 bg-slate-900/[0.1] font-semibold text-slate-950"
                      }`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
