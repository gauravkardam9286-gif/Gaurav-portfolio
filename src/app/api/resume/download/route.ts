import fs from "node:fs";
import { NextResponse } from "next/server";
import { getPrivateResumePath } from "@/lib/assets";
import {
  escapeHtml,
  isEmailServiceConfigured,
  verifyDownloadToken,
} from "@/lib/resumeAccess";

export const runtime = "nodejs";

function forbiddenHtml(message: string) {
  return new NextResponse(
    `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Permission Required</title>
</head>
<body style="margin:0; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif; background:#e9eef5; color:#0f172a; min-height:100vh; display:flex; align-items:center; justify-content:center; padding:24px;">
  <main style="max-width:460px; width:100%; background:#ffffff; border:1px solid #cbd5e1; border-radius:10px; padding:28px;">
    <p style="margin:0 0 8px; font-family:ui-monospace,monospace; font-size:11px; letter-spacing:0.1em; text-transform:uppercase; color:#b91c1c;">Access Restricted</p>
    <h1 style="margin:0 0 12px; font-size:21px; color:#0f294a;">Permission required</h1>
    <p style="margin:0 0 22px; font-size:14px; line-height:1.65; color:#475569;">${escapeHtml(message)}</p>
    <a href="/" style="display:inline-block; background:#0f294a; color:#ffffff; text-decoration:none; padding:10px 16px; border-radius:6px; font-size:13px; font-weight:500;">Request Access on Portfolio</a>
  </main>
</body>
</html>`,
    {
      status: 403,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function GET(request: Request) {
  if (!isEmailServiceConfigured()) {
    return forbiddenHtml(
      "Resume download approval service is not configured yet."
    );
  }

  const url = new URL(request.url);
  const token = url.searchParams.get("token") ?? "";
  const payload = verifyDownloadToken(token);

  if (!payload) {
    return forbiddenHtml(
      "This download link is invalid or has expired. Please request permission again from the portfolio."
    );
  }

  const resumePath = getPrivateResumePath();
  if (!fs.existsSync(resumePath)) {
    return NextResponse.json(
      { error: "Resume file not found." },
      { status: 404 }
    );
  }

  const pdfBuffer = fs.readFileSync(resumePath);
  return new NextResponse(pdfBuffer, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Gaurav-Kardam-Resume.pdf"',
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
