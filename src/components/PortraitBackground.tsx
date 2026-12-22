"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { VlsiChipVisual } from "./VlsiChipVisual";

interface PortraitBackgroundProps {
  /** Resolved public URL (e.g. /images/gaurav-profile.jpg) or null if not yet uploaded. */
  photoSrc: string | null;
}

/**
 * Persistent full-website background identity (back → front):
 *  0. Full-bleed real hardware bench photograph (/images/hardware-setup-bg.jpg)
 *     at the very back, softly toned into the cool-slate/navy palette.
 *  1. Multi-directional dark-slate studio shading (brighter left reading pocket,
 *     deeper navy-slate toward the right and lower edges).
 *  2. Subtle architectural engineering grid.
 *  3. Gaurav's real profile photograph (/images/gaurav-profile.jpg) on the right
 *     with a very subtle rotating hairline circular outline.
 *  4. Slowly rotating 3D VLSI QFP-48 microchip on the lower-left across all sections.
 */
export function PortraitBackground({ photoSrc }: PortraitBackgroundProps) {
  const [imageError, setImageError] = useState(false);
  const [inHero, setInHero] = useState(true);
  const showPhoto = Boolean(photoSrc) && !imageError;

  useEffect(() => {
    const onScroll = () => {
      const heroThreshold = Math.max(window.innerHeight * 0.45, 280);
      setInHero(window.scrollY < heroThreshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#c9d5e5]"
    >
      {/* LAYER 0 (sabse peeche): Real hardware setup bench photo across the entire viewport */}
      <div className="absolute inset-0">
        <Image
          src="/images/hardware-setup-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[0.68] contrast-[1.12] saturate-[0.58] opacity-[0.60]"
        />
      </div>

      {/* LAYER 1: Multi-directional soft dark-slate shading over the hardware backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(128deg,rgba(237,241,247,0.68)_0%,rgba(210,222,238,0.56)_40%,rgba(170,189,214,0.50)_74%,rgba(130,154,186,0.54)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_18%_22%,rgba(248,250,252,0.50)_0%,transparent_65%),radial-gradient(ellipse_58%_78%_at_86%_42%,rgba(12,33,62,0.34)_0%,transparent_70%),radial-gradient(ellipse_52%_58%_at_10%_88%,rgba(15,41,74,0.26)_0%,transparent_68%),radial-gradient(ellipse_75%_40%_at_55%_102%,rgba(15,23,42,0.20)_0%,transparent_68%)]" />

      {/* LAYER 2: Subtle architectural engineering grid */}
      <div className="absolute inset-0 bg-engineering-grid opacity-80" />

      {/* LAYER 3: Large persistent portrait composition (right-anchored on desktop, compact on mobile) */}
      <div
        className="
          absolute
          right-[-14%] top-[86px] h-[230px] w-[230px]
          sm:right-[-10%] sm:top-[84px] sm:h-[340px] sm:w-[340px]
          md:right-[-4%] md:top-1/2 md:h-[460px] md:w-[460px] md:-translate-y-1/2
          lg:right-[1%] lg:h-[min(74vh,590px)] lg:w-[min(74vh,590px)]
          xl:right-[4%] xl:h-[min(78vh,640px)] xl:w-[min(78vh,640px)]
        "
      >
        {/* Very subtle rotating circular outline — photo itself stays completely stable */}
        <svg
          viewBox="0 0 600 600"
          fill="none"
          className="animate-orbit-outline absolute -inset-5 h-[calc(100%+2.5rem)] w-[calc(100%+2.5rem)] text-[#0f294a] sm:-inset-7 sm:h-[calc(100%+3.5rem)] sm:w-[calc(100%+3.5rem)]"
        >
          <circle
            cx="300"
            cy="300"
            r="288"
            stroke="currentColor"
            strokeOpacity="0.26"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <circle
            cx="300"
            cy="300"
            r="274"
            stroke="#1d4ed8"
            strokeOpacity="0.22"
            strokeWidth="0.85"
            strokeDasharray="110 220"
          />
          <circle cx="300" cy="12" r="3" fill="#1d4ed8" fillOpacity="0.52" />
          <circle cx="300" cy="588" r="2.5" fill="#0f294a" fillOpacity="0.42" />
          <circle cx="12" cy="300" r="2" fill="#0f294a" fillOpacity="0.34" />
        </svg>

        {/* Stationary portrait circle — darker, richer tone with exact proportions */}
        <div
          className={`
            relative h-full w-full overflow-hidden rounded-full
            border border-[#0f294a]/35 bg-[#061224]
            shadow-[0_28px_70px_-20px_rgba(6,16,32,0.58)]
            transition-opacity duration-500 ease-out
            [mask-image:radial-gradient(circle_at_50%_46%,black_66%,rgba(0,0,0,0.78)_84%,transparent_100%)]
            ${
              inHero
                ? "opacity-[0.42] sm:opacity-[0.54] md:opacity-[0.68] lg:opacity-[0.84] xl:opacity-[0.88]"
                : "opacity-[0.26] sm:opacity-[0.34] md:opacity-[0.42] lg:opacity-[0.50] xl:opacity-[0.54]"
            }
          `}
        >
          {showPhoto && photoSrc ? (
            <Image
              src={photoSrc}
              alt=""
              fill
              priority
              sizes="(max-width: 640px) 250px, (max-width: 768px) 360px, (max-width: 1024px) 460px, 640px"
              className="object-cover object-[46%_14%] brightness-[0.68] contrast-[1.18] saturate-[1.08]"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_42%,#cbd5e1_0%,#e2e8f0_52%,#f1f5f9_100%)] px-6 text-center">
              <span className="font-mono text-6xl font-semibold tracking-tight text-[#0f294a]/30 sm:text-7xl lg:text-8xl">
                {PROFILE.initials}
              </span>
              <span className="mt-3 hidden font-mono text-[11px] uppercase tracking-[0.18em] text-[#0f294a]/50 sm:block">
                Portrait Background
              </span>
              <span className="mt-1 hidden font-mono text-[10px] text-slate-600/80 lg:block">
                public/images/gaurav-profile.jpg
              </span>
            </div>
          )}

          {/* Soft dark-navy edge vignette for cohesive studio depth */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_48%_38%,rgba(6,16,32,0.06)_0%,rgba(6,16,32,0.28)_66%,rgba(6,16,32,0.62)_100%)]" />
        </div>
      </div>

      {/* Asymmetric shading veil: lighter left reading zone tapering into deeper navy-slate right side */}
      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(232,238,246,0.56)_0%,rgba(214,225,239,0.34)_40%,rgba(15,41,74,0.05)_72%,rgba(10,25,48,0.14)_100%)]" />

      {/* LAYER 4: Persistent rotating 3D VLSI microchip anchored lower-left across the entire site */}
      <div
        className={`
          absolute
          -left-12 -bottom-10 h-[220px] w-[220px]
          sm:-left-10 sm:-bottom-10 sm:h-[290px] sm:w-[290px]
          md:-left-8 md:-bottom-10 md:h-[340px] md:w-[340px]
          lg:-left-6 lg:-bottom-10 lg:h-[420px] lg:w-[420px]
          xl:left-0 xl:-bottom-8 xl:h-[460px] xl:w-[460px]
          transition-opacity duration-500 ease-out
          ${
            inHero
              ? "opacity-[0.24] sm:opacity-[0.30] lg:opacity-[0.36]"
              : "opacity-[0.18] sm:opacity-[0.22] lg:opacity-[0.28]"
          }
        `}
      >
        <VlsiChipVisual scrollSync />
      </div>

      {/* Subtle top-edge tonal shade under the sticky navbar */}
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#d8e1ed]/65 to-transparent" />
    </div>
  );
}
