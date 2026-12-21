import { NextResponse } from "next/server";
import {
  createDownloadToken,
  escapeHtml,
  getBaseUrl,
  isEmailServiceConfigured,
  sendEmailViaResend,
  verifyApprovalToken,
} from "@/lib/resumeAccess";

export const runtime = "nodejs";

function htmlPage(title: string, heading: string, body: string, accent = "#0f294a") {
  return new NextResponse(
    `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif; background:#e9eef5; color:#0f172a; min-height:100vh; display:flex; align-items:center; justify-content:center; padding:24px;">
  <main style="max-width:480px; width:100%; background:#ffffff; border:1px solid #cbd5e1; border-radius:10px; padding:28px; box-shadow:0 8px 30px -16px rgba(15,41,74,0.2);">
    <p style="margin:0 0 8px; font-family:ui-monospace,monospace; font-size:11px; letter-spacing:0.1em; text-transform:uppercase; color:${accent};">Resume Permission</p>
    <h1 style="margin:0 0 12px; font-size:22px; color:#0f294a;">${escapeHtml(heading)}</h1>
    <p style="margin:0 0 22px; font-size:14px; line-height:1.65; color:#475569;">${body}</p>
    <a href="/" style="display:inline-block; background:#0f294a; color:#ffffff; text-decoration:none; padding:10px 16px; border-radius:6px; font-size:13px; font-weight:500;">Back to Portfolio</a>
  </main>
</body>
</html>`,
    {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function GET(request: Request) {
  if (!isEmailServiceConfigured()) {
    return htmlPage(
      "Service Not Configured",
      "Email service not configured",
      "Set RESEND_API_KEY and RESEND_APPROVAL_SECRET in your server environment to review resume requests.",
      "#b45309"
    );
  }

  const url = new URL(request.url);
  const action = url.searchParams.get("action");
  const token = url.searchParams.get("token") ?? "";

  const payload = verifyApprovalToken(token);
  if (!payload) {
    return htmlPage(
      "Invalid or Expired Link",
      "Approval link invalid or expired",
      "This permission link is no longer valid (links expire after 7 days).",
      "#b91c1c"
    );
  }

  if (action === "decline") {
    return htmlPage(
      "Request Declined",
      "Download request declined",
      `No download link was sent to <strong>${escapeHtml(payload.requesterEmail)}</strong>.`,
      "#475569"
    );
  }

  if (action !== "approve") {
    return htmlPage(
      "Invalid Action",
      "Unknown review action",
      "Please use the Approve or Decline button directly from the email.",
      "#b91c1c"
    );
  }

  const downloadToken = createDownloadToken(
    payload.requesterName,
    payload.requesterEmail
  );
  const baseUrl = getBaseUrl(request.url);
  const downloadUrl = `${baseUrl}/api/resume/download?token=${encodeURIComponent(downloadToken)}`;

  const sendResult = await sendEmailViaResend({
    to: payload.requesterEmail,
    subject: "Approved: Gaurav Kardam's Resume Download Link",
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0f172a; max-width: 540px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 8px; background: #ffffff;">
        <p style="font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #1d4ed8; margin: 0 0 8px;">Access Approved</p>
        <h2 style="margin: 0 0 12px; font-size: 20px; color: #0f294a;">Hi ${escapeHtml(payload.requesterName)},</h2>
        <p style="font-size: 14px; line-height: 1.65; color: #334155; margin: 0 0 20px;">
          Gaurav Kardam has approved your request to download his resume. Use the button below to download the PDF. This private link expires in 48 hours.
        </p>
        <a href="${downloadUrl}" style="display: inline-block; background: #0f294a; color: #ffffff; text-decoration: none; padding: 11px 18px; border-radius: 6px; font-size: 14px; font-weight: 600;">Download Resume PDF</a>
        <p style="font-size: 11px; color: #94a3b8; margin: 22px 0 0;">If the button doesn't work, copy this link into your browser:<br />${escapeHtml(downloadUrl)}</p>
      </div>
    `,
  });

  if (!sendResult.ok) {
    return htmlPage(
      "Delivery Failed",
      "Could not email download link",
      `The request was verified, but sending the approved link to <strong>${escapeHtml(payload.requesterEmail)}</strong> failed. Please check your Resend sender domain configuration.`,
      "#b91c1c"
    );
  }

  return htmlPage(
    "Approved",
    "Permission approved!",
    `A private 48-hour download link has been emailed to <strong>${escapeHtml(payload.requesterEmail)}</strong>.`,
    "#15803d"
  );
}
