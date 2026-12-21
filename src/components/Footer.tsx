import { PROFILE, SOCIAL_PROFILES } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#b9c8dc]/70 bg-[linear-gradient(90deg,rgba(224,232,243,0.9)_0%,rgba(198,212,230,0.88)_100%)]">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-5 py-8 text-xs font-medium text-slate-800 sm:flex-row sm:items-center sm:px-8">
        <p>
          &copy; {year} {PROFILE.name} · B.Tech ECE, RKGIT (AKTU)
        </p>

        <div className="flex items-center gap-5">
          {SOCIAL_PROFILES.map((s) => (
            <a
              key={s.id}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-slate-950"
            >
              {s.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
