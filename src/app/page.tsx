import { PortfolioShell } from "@/components/PortfolioShell";
import { findProfilePhoto, hasResumeFile } from "@/lib/assets";
import { getOwnerEmail, isEmailServiceConfigured } from "@/lib/resumeAccess";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const photoSrc = findProfilePhoto();
  const hasResumePdf = hasResumeFile();
  const emailServiceConfigured = isEmailServiceConfigured();
  const ownerEmail = getOwnerEmail();

  return (
    <PortfolioShell
      photoSrc={photoSrc}
      hasResumePdf={hasResumePdf}
      emailServiceConfigured={emailServiceConfigured}
      ownerEmail={ownerEmail}
    />
  );
}
