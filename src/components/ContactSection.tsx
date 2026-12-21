"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Info } from "lucide-react";
import { PROFILE, SOCIAL_PROFILES } from "@/data/portfolio";

const LINKEDIN_URL =
  SOCIAL_PROFILES.find((p) => p.id === "linkedin")?.href ??
  "https://www.linkedin.com/in/gauravkardam9286/";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError("Please fill in your name, email address, and message.");
      setSubmittedNotice(false);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      setSubmittedNotice(false);
      return;
    }

    setError(null);
    setSubmittedNotice(true);
  };

  const handleCopyMessage = async () => {
    const draft = `Hi Gaurav,\n\nName: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[#b9c8dc]/70 bg-[linear-gradient(120deg,rgba(209,221,236,0.48)_0%,rgba(182,199,222,0.34)_100%)]"
    >
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1e3a8a]">
              06 / Contact
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              {PROFILE.contactHeading}
            </h2>
            <p className="mt-4 text-[15px] font-medium leading-relaxed text-slate-900">
              {PROFILE.contactText}
            </p>

            <div className="mt-6 flex items-start gap-2.5 rounded-md border border-slate-900/20 bg-[linear-gradient(155deg,rgba(218,224,234,0.88)_0%,rgba(196,205,219,0.84)_100%)] p-4 text-xs font-medium leading-relaxed text-slate-900">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1e3a8a]" />
              <p>
                No backend email service is connected yet, so messages are not sent automatically. You can copy your drafted message here or reach out directly on LinkedIn.
              </p>
            </div>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0c2340] transition-colors hover:text-[#1e3a8a]"
            >
              Message me on LinkedIn
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="eng-card space-y-5 rounded-lg p-6 sm:p-7"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSubmittedNotice(false);
                    }}
                    placeholder="Your name"
                    autoComplete="name"
                    className="mt-1.5 w-full rounded-md border border-slate-900/25 bg-slate-100/85 px-3.5 py-2.5 text-sm text-slate-950 placeholder-slate-600 transition-colors focus:border-blue-800 focus:bg-slate-50 focus:outline-none focus:ring-1 focus:ring-blue-800"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setSubmittedNotice(false);
                    }}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="mt-1.5 w-full rounded-md border border-slate-900/25 bg-slate-100/85 px-3.5 py-2.5 text-sm text-slate-950 placeholder-slate-600 transition-colors focus:border-blue-800 focus:bg-slate-50 focus:outline-none focus:ring-1 focus:ring-blue-800"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-700"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setSubmittedNotice(false);
                  }}
                  placeholder="Write your message..."
                  className="mt-1.5 w-full resize-none rounded-md border border-slate-900/25 bg-slate-100/85 px-3.5 py-2.5 text-sm text-slate-950 placeholder-slate-600 transition-colors focus:border-blue-800 focus:bg-slate-50 focus:outline-none focus:ring-1 focus:ring-blue-800"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs text-rose-700"
                >
                  {error}
                </p>
              )}

              {submittedNotice && (
                <div
                  role="status"
                  className="space-y-3 rounded border border-amber-200 bg-amber-50 p-4"
                >
                  <p className="text-xs leading-relaxed text-amber-900">
                    <strong>Not sent — preview only.</strong> Connect an email service (Resend, Formspree, or EmailJS) to enable live submissions, or copy your draft below.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Draft
                        </>
                      )}
                    </button>
                    <a
                      href={LINKEDIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-800 hover:bg-blue-100"
                    >
                      Open LinkedIn
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-md bg-[#0f294a] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1e3a8a] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
