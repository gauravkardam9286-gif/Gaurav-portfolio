"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  PROJECTS,
  type ProjectItem,
  type ProjectStatus,
} from "@/data/portfolio";
import { ProjectModal } from "./ProjectModal";

const STATUS_STYLE: Record<ProjectStatus, string> = {
  "In Progress": "border-blue-200 bg-blue-50 text-blue-700",
  Concept: "border-slate-200 bg-slate-100 text-slate-700",
  "Details to Confirm": "border-amber-200 bg-amber-50 text-amber-800",
};

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section id="projects" className="bg-transparent">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1e3a8a]">
          03 / Projects
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          Projects &amp; Experiments
        </h2>
        <p className="mt-2 max-w-xl text-sm font-medium leading-relaxed text-slate-800">
          Student hardware/software work, ongoing electronics experiments, and early concepts. Click any item to read full details.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              className="eng-card eng-card-hover group flex h-full w-full flex-col rounded-lg p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            >
              <div className="flex w-full items-center justify-between gap-3">
                <span className="font-mono text-xs font-semibold text-slate-600">
                  {project.index}
                </span>
                <span
                  className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10.5px] font-medium ${STATUS_STYLE[project.status]}`}
                >
                  {project.status}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-950 transition-colors group-hover:text-[#1e3a8a]">
                {project.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-800">
                {project.shortDescription}
              </p>

              <ul className="mt-5 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-slate-900/20 bg-slate-900/[0.07] px-2 py-0.5 font-mono text-[11px] font-medium text-slate-950"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-auto w-full pt-6">
                <div className="flex items-center justify-between border-t border-slate-200 pt-3.5 text-sm font-semibold text-slate-900 transition-colors group-hover:text-[#0f294a]">
                  <span>View details</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-700" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
