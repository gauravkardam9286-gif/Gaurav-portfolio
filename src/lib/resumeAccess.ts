import crypto from "node:crypto";

export const DEFAULT_OWNER_EMAIL = "gauravkardam9286@gmail.com";

export interface ApprovalPayload {
  type: "approval";
  requesterName: string;
  requesterEmail: string;
  reason: string;
  exp: number;
  nonce: string;
}

export interface DownloadPayload {
  type: "download";
  requesterName: string;
  requesterEmail: string;
  exp: number;
  nonce: string;
}

export function getOwnerEmail(): string {
  return process.env.RESUME_OWNER_EMAIL?.trim() || DEFAULT_OWNER_EMAIL;
}

export function isEmailServiceConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY?.trim() &&
      process.env.RESUME_APPROVAL_SECRET?.trim()
  );
}

function getSigningSecret(): string {
  const secret = process.env.RESUME_APPROVAL_SECRET?.trim();
  if (!secret) {
    throw new Error("RESUME_APPROVAL_SECRET is not configured.");
  }
  return secret;
}

function base64UrlEncode(input: Buffer | string): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function base64UrlDecode(input: string): string {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/");
  const padLen = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + "=".repeat(padLen), "base64").toString("utf8");
}

function signPayload(payload: ApprovalPayload | DownloadPayload): string {
  const encoded = base64UrlEncode(JSON.stringify(payload));
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(encoded)
    .digest();
  return `${encoded}.${base64UrlEncode(sig)}`;
}

function verifyToken<T extends ApprovalPayload | DownloadPayload>(
  token: string,
  expectedType: T["type"]
): T | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 2) return null;
    const [encoded, providedSig] = parts;
    if (!encoded || !providedSig) return null;

    const expectedSig = base64UrlEncode(
      crypto
        .createHmac("sha256", getSigningSecret())
        .update(encoded)
        .digest()
    );

    const a = Buffer.from(providedSig, "utf8");
    const b = Buffer.from(expectedSig, "utf8");
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return null;
    }

    const decoded = JSON.parse(base64UrlDecode(encoded)) as T;
    if (decoded.type !== expectedType) return null;
    if (typeof decoded.exp !== "number" || Date.now() > decoded.exp) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

export function createApprovalToken(
  requesterName: string,
  requesterEmail: string,
  reason: string
): string {
  const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
  return signPayload({
    type: "approval",
    requesterName,
    requesterEmail,
    reason,
    exp: Date.now() + sevenDaysMs,
    nonce: crypto.randomBytes(8).toString("hex"),
  });
}

export function verifyApprovalToken(token: string): ApprovalPayload | null {
  return verifyToken<ApprovalPayload>(token, "approval");
}

export function createDownloadToken(
  requesterName: string,
  requesterEmail: string
): string {
  const fortyEightHoursMs = 48 * 60 * 60 * 1000;
  return signPayload({
    type: "download",
    requesterName,
    requesterEmail,
    exp: Date.now() + fortyEightHoursMs,
    nonce: crypto.randomBytes(8).toString("hex"),
  });
}

export function verifyDownloadToken(token: string): DownloadPayload | null {
  return verifyToken<DownloadPayload>(token, "download");
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function getBaseUrl(requestUrl: string): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/$/, "");
  }
  const url = new URL(requestUrl);
  return `${url.protocol}//${url.host}`;
}

export async function sendEmailViaResend(params: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Gaurav Kardam Portfolio <onboarding@resend.dev>";

  if (!apiKey) {
    return { ok: false, error: "RESEND_API_KEY is not configured." };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [params.to],
        subject: params.subject,
        html: params.html,
        ...(params.replyTo ? { reply_to: params.replyTo } : {}),
      }),
    });

    if (!res.ok) {
      const bodyText = await res.text();
      return { ok: false, error: `Email provider error (${res.status}): ${bodyText}` };
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Network error sending email.",
    };
  }
}
