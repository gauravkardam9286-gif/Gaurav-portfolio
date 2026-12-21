import { PROFILE } from "@/data/portfolio";

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-y border-[#1b3a63] bg-[#0f294a]/88 text-white"
    >
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <p className="font-mono text-xs uppercase tracking-widest text-blue-200">
          04 / Education
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Academic Background
        </h2>

        <div className="mt-8 rounded-lg border border-white/15 bg-white/[0.06] p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-2xl">
              <h3 className="text-lg font-semibold text-white sm:text-xl">
                {PROFILE.education.degree}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-blue-200">
                {PROFILE.education.institution}
              </p>
              <p className="mt-0.5 text-sm text-slate-300">
                {PROFILE.education.affiliation}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-200/90">
                {PROFILE.education.summary}
              </p>
            </div>

            <span className="shrink-0 self-start rounded border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[11px] text-blue-100">
              Undergraduate
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
