import { NextResponse } from "next/server";
import { hasResumeFile } from "@/lib/assets";
import {
  createApprovalToken,
  escapeHtml,
  getBaseUrl,
  getOwnerEmail,
  isEmailServiceConfigured,
  sendEmailViaResend,
} from "@/lib/resumeAccess";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!hasResumeFile()) {
    return NextResponse.json(
      { error: "Resume file is currently unavailable on the server." },
      { status: 404 }
    );
  }

  let body: { name?: unknown; email?: unknown; reason?: unknown };
  try {
    body = (await request.json()) as {
      name?: unknown;
      email?: unknown;
      reason?: unknown;
    };
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const reason = typeof body.reason === "string" ? body.reason.trim() : "";

  if (!name || name.length < 2) {
    return NextResponse.json(
      { error: "Please enter your full name." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (!isEmailServiceConfigured()) {
    return NextResponse.json(
      {
        configured: false,
        ownerEmail: getOwnerEmail(),
        error:
          "Email permission delivery is not configured on the server yet. Add RESEND_API_KEY and RESUME_APPROVAL_SECRET to .env.local to activate automatic approval emails.",
      },
      { status: 503 }
    );
  }

  const token = createApprovalToken(
    name.slice(0, 120),
    email.slice(0, 180),
    reason.slice(0, 500)
  );
  const baseUrl = getBaseUrl(request.url);
  const approveUrl = `${baseUrl}/api/resume/review?action=approve&token=${encodeURIComponent(token)}`;
  const declineUrl = `${baseUrl}/api/resume/review?action=decline&token=${encodeURIComponent(token)}`;

  const ownerEmail = getOwnerEmail();
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeReason = reason ? escapeHtml(reason) : "Not specified";

  const sendResult = await sendEmailViaResend({
    to: ownerEmail,
    replyTo: email,
    subject: `Resume Download Request from ${name}`,
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0f172a; max-width: 560px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 8px; background: #ffffff;">
        <p style="font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #1d4ed8; margin: 0 0 8px;">Portfolio Resume Permission</p>
        <h2 style="margin: 0 0 16px; font-size: 20px; color: #0f294a;">Someone requested your resume</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #64748b; width: 110px;">Name</td>
            <td style="padding: 8px 0; font-weight: 600;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b;">Email</td>
            <td style="padding: 8px 0;">${safeEmail}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; vertical-align: top;">Reason</td>
            <td style="padding: 8px 0;">${safeReason}</td>
          </tr>
        </table>
        <p style="font-size: 13px; color: #475569; margin: 0 0 20px;">
          Clicking <strong>Approve &amp; Send Link</strong> will email a private 48-hour download link directly to <strong>${safeEmail}</strong>.
        </p>
        <div style="display: flex; gap: 12px;">
          <a href="${approveUrl}" style="display: inline-block; background: #0f294a; color: #ffffff; text-decoration: none; padding: 11px 18px; border-radius: 6px; font-size: 14px; font-weight: 600;">Approve &amp; Send Link</a>
          <a href="${declineUrl}" style="display: inline-block; background: #f1f5f9; color: #334155; text-decoration: none; padding: 11px 18px; border-radius: 6px; font-size: 14px; font-weight: 500; border: 1px solid #cbd5e1; margin-left: 8px;">Decline</a>
        </div>
        <p style="font-size: 11px; color: #94a3b8; margin: 22px 0 0;">This approval link expires in 7 days.</p>
      </div>
    `,
  });

  if (!sendResult.ok) {
    return NextResponse.json(
      {
        configured: true,
        error: "Failed to send permission email. Please check email provider settings.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    message:
      "Permission request sent to Gaurav's email. Once approved, you will receive a private download link at your email address.",
  });
}
