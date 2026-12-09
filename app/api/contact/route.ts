import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { COMPANY } from "@/content/company";
import { projectEnquirySchema } from "@/lib/validation";

const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    rateBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return false;
}

export async function POST(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientIp = forwardedFor?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        message: "Too many enquiry requests. Please try again in a few minutes or call our studio desk.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, configured: true, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = projectEnquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        message: "Please review the highlighted fields.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot triggered — silently reject as spam
  if (data.website && data.website.length > 0) {
    return NextResponse.json(
      { ok: false, configured: true, message: "Submission rejected." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || "DigiBricks Website <onboarding@resend.dev>";
  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || COMPANY.contacts.production.email;

  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        message:
          "Server email delivery is pending environment configuration (RESEND_API_KEY). Please email your brief directly to official@digitalbricksvfx.com or call our production desk.",
      },
      { status: 503 }
    );
  }

  try {
    const resend = new Resend(apiKey);
    const subject = `[DigiBricks Enquiry] ${data.projectType} — ${data.fullName}`;
    const textBody = [
      `Name: ${data.fullName}`,
      `Company / Banner: ${data.company || "Not provided"}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Project Type: ${data.projectType}`,
      `Estimated Timeline: ${data.timeline}`,
      `Reference URL: ${data.referenceUrl || "Not provided"}`,
      "",
      "Project Requirements:",
      data.requirements,
    ].join("\n");

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: data.email,
      subject,
      text: textBody,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          message:
            "Unable to deliver your enquiry right now. Please contact official@digitalbricksvfx.com directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        configured: true,
        message:
          "Thank you. Your project enquiry has been delivered to the DigiBricks studio team.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        message:
          "Unexpected server error while sending enquiry. Please email official@digitalbricksvfx.com directly.",
      },
      { status: 500 }
    );
  }
}
