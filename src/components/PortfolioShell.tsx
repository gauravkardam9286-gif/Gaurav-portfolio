"use client";

import { useState } from "react";
import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";
import { EducationSection } from "./EducationSection";
import { Footer } from "./Footer";
import { HeroSection } from "./HeroSection";
import { Navbar } from "./Navbar";
import { PortraitBackground } from "./PortraitBackground";
import { ProjectsSection } from "./ProjectsSection";
import { ResumeModal } from "./ResumeModal";
import { SkillsSection } from "./SkillsSection";
import { SocialSection } from "./SocialSection";

interface PortfolioShellProps {
  photoSrc: string | null;
  hasResumePdf: boolean;
  emailServiceConfigured: boolean;
  ownerEmail: string;
}

export function PortfolioShell({
  photoSrc,
  hasResumePdf,
  emailServiceConfigured,
  ownerEmail,
}: PortfolioShellProps) {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#e9eef5] text-slate-900">
      {/* Persistent full-website photographic identity behind all sections */}
      <PortraitBackground photoSrc={photoSrc} />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <main className="flex-1">
          <HeroSection
            photoSrc={photoSrc}
            onRequestResume={() => setResumeModalOpen(true)}
          />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <EducationSection />
          <SocialSection />
          <ContactSection />
        </main>

        <Footer />
      </div>

      <ResumeModal
        open={resumeModalOpen}
        hasResumePdf={hasResumePdf}
        emailServiceConfigured={emailServiceConfigured}
        ownerEmail={ownerEmail}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}
