"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Info, X } from "lucide-react";
import type { ProjectItem, ProjectStatus } from "@/data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const STATUS_STYLE: Record<ProjectStatus, string> = {
  "In Progress": "border-blue-200 bg-blue-50 text-blue-700",
  Concept: "border-slate-200 bg-slate-100 text-slate-700",
  "Details to Confirm": "border-amber-200 bg-amber-50 text-amber-800",
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/45 p-4 sm:p-6 backdrop-blur-[2px]"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-slate-900/25 bg-[linear-gradient(155deg,#e2e7ef_0%,#d2dae6_100%)] p-6 sm:p-8 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs text-slate-400">
                    PROJECT {project.index}
                  </span>
                  <span
                    className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10.5px] font-medium ${STATUS_STYLE[project.status]}`}
                  >
                    {project.status}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2.5 text-2xl font-semibold tracking-tight text-slate-900"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-slate-200 text-slate-500 transition-colors hover:border-slate-400 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="mt-6 space-y-6">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-500">
                  Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {project.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-500">
                    Problem Statement
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {project.problemStatement}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-500">
                    Working Principle
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {project.workingPrinciple}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-500">
                  Technologies Used
                </h4>
                <ul className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-800"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-500">
                  Learning Outcomes
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700">
                  {project.learningOutcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-700" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-start gap-2.5 rounded border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                <span>{project.statusNote}</span>
              </div>
            </div>

            <div className="mt-7 flex justify-end border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
