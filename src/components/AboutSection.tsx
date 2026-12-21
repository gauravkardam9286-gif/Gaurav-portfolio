import { PROFILE } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section id="about" className="bg-transparent">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1e3a8a]">
              01 / About
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              {PROFILE.aboutHeading}
            </h2>

            <div className="mt-6 space-y-4 text-[15px] font-medium leading-[1.8] text-slate-900">
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 lg:pt-11">
            <div className="eng-card rounded-lg p-5 sm:p-6">
              <dl className="divide-y divide-slate-300/70">
                {PROFILE.quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <dt className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700">
                      {fact.label}
                    </dt>
                    <dd className="text-sm font-semibold text-slate-950 sm:text-right">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-800">
                Areas of Interest
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {PROFILE.aboutInterests.map((item) => (
                  <li
                    key={item}
                    className="rounded border border-slate-900/20 bg-slate-200/85 px-2.5 py-1 text-xs font-medium text-slate-900"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
