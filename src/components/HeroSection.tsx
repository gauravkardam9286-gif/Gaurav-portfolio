"use client";

import { ArrowDownRight, Download, ImagePlus } from "lucide-react";
import { PROFILE, SOCIAL_PROFILES } from "@/data/portfolio";
import { PcbTracePattern } from "./PcbTracePattern";

interface HeroSectionProps {
  photoSrc: string | null;
  onRequestResume: () => void;
}

const LINKEDIN_URL =
  SOCIAL_PROFILES.find((p) => p.id === "linkedin")?.href ??
  "https://www.linkedin.com/in/gauravkardam9286/";

const GITHUB_URL =
  SOCIAL_PROFILES.find((p) => p.id === "github")?.href ??
  "https://github.com/gauravkardam9286-gif";

export function HeroSection({
  photoSrc,
  onRequestResume,
}: HeroSectionProps) {

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/80 bg-transparent"
    >
      {/* Subtle PCB trace pattern across hero without blocking the persistent background portrait or 3D VLSI chip */}
      <PcbTracePattern />

      <div className="relative z-10 mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left column: Identity, introduction, buttons & links */}
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded border border-slate-900/20 bg-slate-200/80 px-2.5 py-1 font-mono text-[11px] font-medium text-[#0c2340]">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-700" />
              B.Tech ECE · RKGIT · AKTU
            </div>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
              {PROFILE.heading}
            </h1>

            <p className="mt-4 max-w-2xl text-base font-semibold leading-relaxed text-[#0c2340] sm:text-[1.08rem]">
              {PROFILE.subtitle}
            </p>

            <div className="mt-6 max-w-xl space-y-4 text-[15px] font-medium leading-[1.78] text-slate-900 sm:text-base">
              {PROFILE.heroIntro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Primary actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#projects"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-[#0f294a] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1e3a8a] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
              >
                View Projects
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onRequestResume}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md border border-slate-900/30 bg-slate-200/85 px-5 py-2.5 text-sm font-medium text-slate-950 transition-colors hover:border-slate-900/50 hover:bg-slate-300/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
              >
                <Download className="h-4 w-4 text-slate-700" />
                Download Resume
              </button>
            </div>

            {/* LinkedIn & GitHub */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-400/50 pt-5">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-900 transition-colors hover:text-[#1e3a8a]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-900 transition-colors hover:text-[#1e3a8a]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                GitHub
              </a>

              {!photoSrc && (
                <span className="inline-flex items-center gap-1.5 rounded border border-amber-200 bg-amber-50/90 px-2.5 py-1 font-mono text-[10.5px] text-amber-900">
                  <ImagePlus className="h-3 w-3 text-amber-700" />
                  Save photo to public/images/gaurav-profile.jpg
                </span>
              )}
            </div>
          </div>

          {/* Right column intentionally open so the persistent portrait & background VLSI chip breathe cleanly */}
          <div className="hidden lg:block lg:col-span-4" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
