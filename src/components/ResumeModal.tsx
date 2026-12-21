"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Info,
  Loader2,
  Lock,
  Mail,
  X,
} from "lucide-react";
import { SOCIAL_PROFILES } from "@/data/portfolio";

interface ResumeModalProps {
  open: boolean;
  hasResumePdf: boolean;
  emailServiceConfigured: boolean;
  ownerEmail: string;
  onClose: () => void;
}

const LINKEDIN_URL =
  SOCIAL_PROFILES.find((p) => p.id === "linkedin")?.href ??
  "https://www.linkedin.com/in/gauravkardam9286/";

export function ResumeModal({
  open,
  hasResumePdf,
  emailServiceConfigured,
  ownerEmail,
  onClose,
}: ResumeModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [unconfiguredNotice, setUnconfiguredNotice] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const handleClose = () => {
    setError(null);
    setSuccessMessage(null);
    setUnconfiguredNotice(false);
    onClose();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    setSuccessMessage(null);
    setUnconfiguredNotice(false);
    setSubmitting(true);

    try {
      const res = await fetch("/api/resume/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          reason: reason.trim(),
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
        error?: string;
      };

      if (res.status === 503 && data.configured === false) {
        setUnconfiguredNotice(true);
        return;
      }

      if (!res.ok || !data.ok) {
        setError(data.error || "Could not submit your request right now.");
        return;
      }

      setSuccessMessage(
        data.message ||
          "Permission request sent. You will receive a private download link after approval."
      );
      setName("");
      setEmail("");
      setReason("");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${encodeURIComponent(
    ownerEmail
  )}?subject=${encodeURIComponent(
    `Resume Request from ${name.trim() || "Portfolio Visitor"}`
  )}&body=${encodeURIComponent(
    `Hi Gaurav,\n\nI would like to request permission to download your resume.\n\nName: ${name.trim()}\nEmail: ${email.trim()}\nReason: ${reason.trim() || "Not specified"}\n\nThank you!`
  )}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-lg border border-slate-900/25 bg-[linear-gradient(155deg,#e2e7ef_0%,#d2dae6_100%)] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded border border-slate-200 bg-slate-50 text-[#0f294a]">
                  <Lock className="h-4 w-4" />
                </div>
                <div>
                  <h3
                    id="resume-modal-title"
                    className="text-base font-semibold text-slate-900"
                  >
                    Request Resume Access
                  </h3>
                  <p className="text-xs text-slate-500">
                    Requires Gaurav&apos;s email approval
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close resume permission dialog"
                className="flex h-8 w-8 items-center justify-center rounded border border-slate-200 text-slate-500 hover:border-slate-400 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {!hasResumePdf ? (
              <div className="mt-5 space-y-3 text-sm text-slate-600">
                <p>The resume PDF is currently not uploaded on the server.</p>
                <code className="block rounded border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-[#0f294a]">
                  private/Gaurav-Kardam-Resume.pdf
                </code>
              </div>
            ) : successMessage ? (
              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3 rounded-md border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                  <p className="leading-relaxed">{successMessage}</p>
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-md bg-[#0f294a] px-4 py-2 text-sm font-medium text-white hover:bg-[#1e3a8a]"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <p className="text-xs leading-relaxed text-slate-600">
                  To protect Gaurav&apos;s personal details, resume downloads are protected. Enter your details below to request permission — once approved via email, a private 48-hour download link will be sent to you.
                </p>

                {!emailServiceConfigured && (
                  <div className="flex items-start gap-2 rounded border border-amber-200 bg-amber-50 p-3 text-[11.5px] leading-relaxed text-amber-900">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                    <span>
                      Automatic approval emails are not active yet (add{" "}
                      <code className="font-mono text-[11px]">RESEND_API_KEY</code> &amp;{" "}
                      <code className="font-mono text-[11px]">RESUME_APPROVAL_SECRET</code>{" "}
                      to <code className="font-mono text-[11px]">.env.local</code>). Meanwhile, you can request access via email directly below.
                    </span>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="resume-req-name"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Full Name
                  </label>
                  <input
                    id="resume-req-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    required
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="resume-req-email"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Your Email
                  </label>
                  <input
                    id="resume-req-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    required
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="resume-req-reason"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Purpose / Organization (optional)
                  </label>
                  <textarea
                    id="resume-req-reason"
                    rows={2}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="e.g., Internship opportunity, collaboration..."
                    className="mt-1 w-full resize-none rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700"
                  >
                    {error}
                  </p>
                )}

                {unconfiguredNotice && (
                  <div className="space-y-2.5 rounded border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                    <p>
                      Server email delivery isn&apos;t configured yet, so this request was not sent automatically. You can email Gaurav directly instead:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 rounded border border-[#0f294a] bg-[#0f294a] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#1e3a8a]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Email Gaurav
                      </a>
                      <a
                        href={LINKEDIN_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50"
                      >
                        LinkedIn
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-md bg-[#0f294a] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1e3a8a] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "Request Permission"
                    )}
                  </button>

                  {!emailServiceConfigured && (
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0f294a] hover:text-blue-700"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Request via Email App
                    </a>
                  )}
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
