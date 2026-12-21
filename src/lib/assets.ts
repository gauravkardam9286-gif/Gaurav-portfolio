import fs from "node:fs";
import path from "node:path";

const PROFILE_CANDIDATES = [
  "gaurav-profile.jpg",
  "gaurav-profile.jpeg",
  "gaurav-profile.png",
  "gaurav-profile.webp",
];

/**
 * Checks public/images for Gaurav's real profile photograph.
 * Returns the public URL path (preferring /images/gaurav-profile.jpg) or null.
 */
export function findProfilePhoto(): string | null {
  const imagesDir = path.join(process.cwd(), "public", "images");
  for (const filename of PROFILE_CANDIDATES) {
    if (fs.existsSync(path.join(imagesDir, filename))) {
      return `/images/${filename}`;
    }
  }
  return null;
}

/**
 * Protected server-only path for the resume PDF so visitors cannot bypass
 * email permission approval by opening a public /resume/*.pdf URL directly.
 */
export function getPrivateResumePath(): string {
  return path.join(process.cwd(), "private", "Gaurav-Kardam-Resume.pdf");
}

export function hasResumeFile(): boolean {
  return fs.existsSync(getPrivateResumePath());
}
